#!/usr/bin/env node
/**
 * Refresh public/it-news.json from Habr develop RSS (via rss2json).
 * Used by the daily Cloud Agent timer.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '..', 'public', 'it-news.json');
const rss = encodeURIComponent('https://habr.com/ru/rss/flows/develop/articles/?fl=ru');
const url = `https://api.rss2json.com/v1/api.json?rss_url=${rss}`;

function stripHtml(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const res = await fetch(url);
if (!res.ok) {
  console.error('RSS fetch failed', res.status);
  process.exit(1);
}
const data = await res.json();
if (data.status !== 'ok' || !Array.isArray(data.items)) {
  console.error('Bad RSS payload', data);
  process.exit(1);
}

const items = data.items.slice(0, 12).map((i, idx) => ({
  id: i.guid || i.link || `habr-${idx}`,
  title: String(i.title || '').trim(),
  text: stripHtml(i.description).slice(0, 220),
  url: i.link || 'https://habr.com/ru/flows/develop/',
  source: 'Хабр',
  publishedAt: i.pubDate || '',
}));

const bundle = {
  updatedAt: new Date().toISOString(),
  items,
};

writeFileSync(outPath, JSON.stringify(bundle, null, 2) + '\n', 'utf8');
console.log(`Wrote ${items.length} items → ${outPath}`);
