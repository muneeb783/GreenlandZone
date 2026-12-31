import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Send, X } from 'lucide-react';
import leaf from '../../assets/web/leaf.webp';
import { ASSISTANT_NAME, HOTLINE, whatsappLink } from '../../config/site';

const GREETING = `Assalam o Alaikum! I'm ${ASSISTANT_NAME}, Greenland Zone's AI assistant. Ask me about our products and services, in English, Urdu or Roman Urdu.`;
const SUGGESTIONS = ['Which toxin binders do you have?', 'Mujhe silage baler ke bare mein batayein', 'کیا آپ ملکنگ پارلر لگاتے ہیں؟'];
const PROBLEMS = {
  unsure: `I am not certain about that answer, so I will not guess. Please ask our team on WhatsApp or call ${HOTLINE}.`,
  slow_down: 'You are sending messages very quickly. Please wait a minute and try again.',
  other: `I cannot answer right now. Please ask our team on WhatsApp or call ${HOTLINE}.`,
};

/* Turns page paths in an answer into links. Everything else stays plain text. */
const PAGE = /(\/(?:products(?:\/(?:mechanization|cowcomfort|feed|poultry))?|contact|footprint|about|team))(?![\w/-])/;
function Answer({ text, onLink }) {
  return text.split(PAGE).map((part, i) =>
    i % 2 ? <Link key={i} to={part} dir="ltr" onClick={onLink}>{part}</Link> : part
  );
}

const Leaf = () => <span className="glz-chat__leaf" aria-hidden="true"><img src={leaf} alt="" /></span>;

/* Floating chat button and window. It appears only where the server says the
   assistant is set up (see functions/api/chat.js). Messages live in this
   component's memory and are gone when the page is reloaded. */
export default function ChatAssistant() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]); // { role, content, problem? }
  const [waiting, setWaiting] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    fetch('/api/chat')
      .then((res) => (res.headers.get('Content-Type')?.includes('json') ? res.json() : null))
      .then((data) => setReady(data?.ready === true))
      .catch(() => {});
  }, []);

  // Into the window when it opens, back to the button when it closes
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open) inputRef.current?.focus();
    else if (wasOpen.current) buttonRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, waiting, open]);

  if (!ready) return null;

  const close = () => setOpen(false);

  const ask = async (question) => {
    const content = question.trim();
    if (!content || waiting) return;
    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setText('');
    setWaiting(true);
    let reply;
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.filter((m) => !m.problem).map((m) => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      reply = data.answer
        ? { role: 'assistant', content: data.answer }
        : { role: 'assistant', content: PROBLEMS[data.error] ?? PROBLEMS.other, problem: true };
    } catch {
      reply = { role: 'assistant', content: PROBLEMS.other, problem: true };
    }
    setMessages([...next, reply]);
    setWaiting(false);
  };

  const lastQuestion = messages.findLast((m) => m.role === 'user')?.content;

  return (
    <div className="glz-chat">
      {open && (
        <div
          className="glz-chat__window"
          role="dialog"
          aria-label={`Chat with ${ASSISTANT_NAME}, the AI assistant`}
          onKeyDown={(e) => e.key === 'Escape' && close()}
        >
          <div className="glz-chat__head">
            <Leaf />
            <div>
              <h2 className="glz-chat__title">{ASSISTANT_NAME}</h2>
              <p className="glz-chat__sub">Greenland Zone&apos;s AI assistant</p>
            </div>
            <button type="button" className="glz-chat__close" onClick={close} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>

          <div ref={logRef} className="glz-chat__log" role="log" aria-live="polite" tabIndex={0}>
            <p className="glz-chat__msg">{GREETING}</p>
            {messages.map((m, i) => (
              <p key={i} dir="auto" className={`glz-chat__msg${m.role === 'user' ? ' glz-chat__msg--user' : ''}`}>
                {m.role === 'user' ? m.content : <Answer text={m.content} onLink={() => window.innerWidth < 720 && setOpen(false)} />}
              </p>
            ))}
            {waiting && (
              <p className="glz-chat__msg glz-chat__dots">
                <span /><span /><span />
                <span className="glz-chat__sr">Writing an answer</span>
              </p>
            )}
            {!messages.length && (
              <div className="glz-chat__suggest">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    dir="auto"
                    onClick={() => {
                      logRef.current.focus(); // this button is about to disappear
                      ask(s);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="glz-chat__form"
            onSubmit={(e) => {
              e.preventDefault();
              inputRef.current.focus(); // the send button is about to be disabled
              ask(text);
            }}
          >
            <input
              ref={inputRef}
              className="glz-input"
              dir="auto"
              value={text}
              maxLength={600}
              placeholder="Type your question"
              aria-label="Your question"
              autoComplete="off"
              onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" className="glz-chat__send" disabled={!text.trim() || waiting} aria-label="Send">
              <Send size={20} />
            </button>
          </form>
          <div className="glz-chat__foot">
            <a href={whatsappLink(lastQuestion)} target="_blank" rel="noreferrer">
              <MessageCircle size={16} />
              Talk to a person on WhatsApp
            </a>
            <p>AI can make mistakes. Follow the product label, and see a vet for sick animals.</p>
          </div>
        </div>
      )}
      <div className={`glz-chat__dock${open ? ' is-open' : ''}`}>
        <button
          ref={buttonRef}
          type="button"
          className="glz-chat__button"
          onClick={() => (open ? close() : setOpen(true))}
          aria-expanded={open}
          aria-label={open ? 'Close chat' : `Ask ${ASSISTANT_NAME}, our AI assistant`}
        >
          {open ? <X size={24} /> : <Leaf />}
          {!open && <span className="glz-chat__label">Ask {ASSISTANT_NAME}</span>}
        </button>
      </div>
    </div>
  );
}
