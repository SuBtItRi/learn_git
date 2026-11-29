export type ItNewsItem = {
  id: string;
  title: string;
  text: string;
  url: string;
  source: string;
  publishedAt: string;
};

export type ItNewsBundle = {
  updatedAt: string;
  items: ItNewsItem[];
};

const HABR_RSS =
  'https://habr.com/ru/rss/flows/develop/articles/?fl=ru';
const RSS2JSON = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(HABR_RSS)}`;
const CACHE_KEY = 'kodshag-it-news-v1';
const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours client cache

function stripHtml(html: string) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function fromRssJson(data: {
  items?: {
    guid?: string;
    link?: string;
    title?: string;
    description?: string;
    pubDate?: string;
  }[];
}): ItNewsItem[] {
  return (data.items ?? []).slice(0, 12).map((i, idx) => ({
    id: i.guid || i.link || `habr-${idx}`,
    title: (i.title || 'Новость').trim(),
    text: stripHtml(i.description || '').slice(0, 220),
    url: i.link || 'https://habr.com/ru/flows/develop/',
    source: 'Хабр',
    publishedAt: i.pubDate || '',
  }));
}

async function loadSeed(): Promise<ItNewsBundle | null> {
  try {
    const base = import.meta.env.BASE_URL || '/';
    const res = await fetch(`${base}it-news.json`, { cache: 'no-cache' });
    if (!res.ok) return null;
    return (await res.json()) as ItNewsBundle;
  } catch {
    return null;
  }
}

function readCache(): ItNewsBundle | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ItNewsBundle & { cachedAt?: number };
    if (!parsed.cachedAt || Date.now() - parsed.cachedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(bundle: ItNewsBundle) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ ...bundle, cachedAt: Date.now() }),
    );
  } catch {
    /* ignore */
  }
}

/** Live IT news: cache → rss2json → seed file. */
export async function loadItNews(): Promise<ItNewsBundle> {
  const cached = readCache();
  if (cached?.items?.length) return cached;

  try {
    const res = await fetch(RSS2JSON, { cache: 'no-cache' });
    if (res.ok) {
      const data = await res.json();
      if (data?.status === 'ok' && Array.isArray(data.items) && data.items.length) {
        const bundle: ItNewsBundle = {
          updatedAt: new Date().toISOString(),
          items: fromRssJson(data),
        };
        writeCache(bundle);
        return bundle;
      }
    }
  } catch {
    /* fall through */
  }

  const seed = await loadSeed();
  if (seed?.items?.length) {
    writeCache(seed);
    return seed;
  }

  return { updatedAt: new Date().toISOString(), items: [] };
}

export function formatNewsDay(iso: string) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    timeZone: 'Europe/Moscow',
  });
}
