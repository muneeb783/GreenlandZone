/* Collects the product text and FAQs from the pages into server/knowledge.json,
   so the chat assistant always knows exactly what the website says. Runs as part
   of `npm run build`; it stops the build if a page can no longer be read. */
import { readFileSync, writeFileSync } from 'node:fs';

const RANGES = [
  { file: 'Mechanization', range: 'Mechanization', path: '/products/mechanization', count: 12 },
  { file: 'CowComfort', range: 'Cow Comfort & Udder Health', path: '/products/cowcomfort', count: 20 },
  { file: 'FeedAdditives', range: 'Feed Additives (dairy)', path: '/products/feed', count: 18 },
  { file: 'PoultryProducts', range: 'Poultry', path: '/products/poultry', count: 7 },
];

/* Reads `const <name> = [ ... ];` from a page. Images and PDFs in it are only
   variable names there, so they evaluate to undefined and drop out. */
function readArray(file, name) {
  const source = readFileSync(new URL(`../src/pages/${file}.jsx`, import.meta.url), 'utf8');
  const match = source.match(new RegExp(`^( *)const ${name} = (\\[[\\s\\S]*?^\\1\\]);`, 'm'));
  if (!match) throw new Error(`build-knowledge: no "${name}" list in ${file}.jsx`);
  const unknown = new Proxy({}, { has: (_, key) => typeof key === 'string', get: () => undefined });
  return new Function('scope', `with (scope) { return ${match[2]} }`)(unknown);
}

const section = ({ title, text }) => (title ? `${title}: ${text.join(' ')}` : text.join(' '));

const ranges = RANGES.map(({ file, range, path, count }) => {
  const products = readArray(file, 'products').map((p) => ({
    name: p.name,
    text: [
      `${p.name} (${p.category}): ${p.shortDesc}.`,
      `${p.features.join('; ')}.`,
      ...(p.details ?? []).map(section),
      ...(p.usage ?? []).map(section),
    ].join(' '),
  }));
  if (products.length < count) throw new Error(`build-knowledge: only ${products.length} products in ${file}.jsx`);
  return { range, path, products };
});

const faqs = readArray('ContactUs', 'faqData');
writeFileSync(new URL('../server/knowledge.json', import.meta.url), `${JSON.stringify({ ranges, faqs }, null, 1)}\n`);
console.log(`knowledge.json: ${ranges.reduce((n, r) => n + r.products.length, 0)} products, ${faqs.length} FAQs`);
