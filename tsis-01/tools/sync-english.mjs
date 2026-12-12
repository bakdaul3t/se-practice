// Refresh the static fallback after editing the English dictionary.
import { readFile, writeFile } from 'node:fs/promises';
import english from '../site/lang/en.js';

const file = new URL('../site/index.html', import.meta.url);
const source = await readFile(file, 'utf8');
const pending = new Map();
const synced = new Set();

function fail(key, reason) {
  throw new Error(`site/index.html: ${key}: ${reason}`);
}

// Count each declaration, including repeated navigation and chooser labels.
// Recognize more spellings here than we support for replacement, so an
// unsupported binding cannot silently leave stale fallback text behind.
for (const match of source.matchAll(/\sdata-(text|label|alt)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
  const key = match[2] ?? match[3] ?? match[4];
  const binding = match[1] + ':' + key;
  pending.set(binding, (pending.get(binding) ?? 0) + 1);
}

function escaped(key, kind) {
  if (!Object.hasOwn(english, key) || typeof english[key] !== 'string') {
    fail(key, 'missing English string');
  }
  if (kind) {
    const binding = kind + ':' + key;
    pending.set(binding, pending.get(binding) - 1);
  }
  synced.add(key);
  return english[key].replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

// Supported template: plain-text leaves and adjacent double-quoted attributes.
const html = source
  .replace(/(\sdata-text="([^"]+)"[^>]*>)[^<]*(?=<\/)/g, (_, start, key) => start + escaped(key, 'text'))
  .replace(/(\sdata-label="([^"]+)" aria-label=")[^"]*/g, (_, start, key) => start + escaped(key, 'label'))
  .replace(/(\sdata-alt="([^"]+)" alt=")[^"]*/g, (_, start, key) => start + escaped(key, 'alt'))
  .replace(/(<title>)[^<]*/, (_, start) => start + escaped('title'))
  .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escaped('description'));

for (const [binding, count] of pending) {
  if (count !== 0) fail(binding, 'unsupported fallback binding');
}
for (const key of Object.keys(english)) {
  // The chooser only renders its validation message after a failed submit.
  if (key !== 'error' && !synced.has(key)) fail(key, 'missing fallback binding');
}
if (html !== source) await writeFile(file, html);
