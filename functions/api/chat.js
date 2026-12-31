/* POST /api/chat answers a visitor's question with an open model on Cloudflare
   Workers AI. Needs a Workers AI binding named AI (Pages project > Settings >
   Bindings), for Production and Preview. Without it the chat button stays hidden.
   Messages are not stored. */
import { isSafeAnswer, MODEL, SYSTEM_PROMPT, tidy } from '../../server/assistant.js';

const MAX_MESSAGES = 12; // recent turns sent to the model
const MAX_LENGTH = 600; // characters in one question
const PER_MINUTE = 8; // questions from one visitor

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });

// Best effort: each Cloudflare location counts for itself. The free plan's daily
// allowance is the hard limit.
const recent = new Map();
function tooMany(visitor) {
  const now = Date.now();
  const times = (recent.get(visitor) ?? []).filter((t) => now - t < 60_000);
  times.push(now);
  if (recent.size > 5000) recent.clear();
  recent.set(visitor, times);
  return times.length > PER_MINUTE;
}

function readMessages(body) {
  if (!Array.isArray(body?.messages)) return null;
  const messages = body.messages.slice(-MAX_MESSAGES).map((m) => ({
    role: m?.role === 'assistant' ? 'assistant' : 'user',
    content: typeof m?.content === 'string' ? m.content.trim() : '',
  }));
  while (messages[0]?.role === 'assistant') messages.shift();
  const last = messages.at(-1);
  if (!last || last.role !== 'user' || messages.some((m) => !m.content)) return null;
  if (messages.some((m) => m.content.length > (m.role === 'user' ? MAX_LENGTH : 3000))) return null;
  return messages;
}

export const onRequestGet = ({ env }) => json({ ready: Boolean(env.AI) });

export async function onRequestPost({ request, env }) {
  if (!env.AI) return json({ error: 'unavailable' }, 503);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return json({ error: 'forbidden' }, 403);
  if (tooMany(request.headers.get('CF-Connecting-IP') ?? 'unknown')) return json({ error: 'slow_down' }, 429);

  const messages = readMessages(await request.json().catch(() => null));
  if (!messages) return json({ error: 'bad_request' }, 400);

  let answer;
  try {
    const result = await env.AI.run(MODEL, {
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 500,
      temperature: 0.2,
      chat_template_kwargs: { enable_thinking: false },
    });
    answer = tidy(result?.choices?.[0]?.message?.content ?? result?.response ?? '');
  } catch (error) {
    console.error('chat:', error?.message); // also reached when the day's free allowance is used up
    return json({ error: 'unavailable' }, 503);
  }
  if (!answer) return json({ error: 'unavailable' }, 503);

  const conversation = messages.map((m) => m.content).join('\n');
  return isSafeAnswer(answer, conversation) ? json({ answer }) : json({ error: 'unsure' });
}
