import { useEffect, useMemo, useState } from 'react';
import { FeedTrailer } from '../components/FeedTrailer';
import {
  FEED_TABS,
  feedPosts,
  type FeedPost,
  type FeedSection,
} from '../data/feed';
import {
  addressAs,
  loadStoredGender,
  resolveGender,
  type UserGender,
} from '../lib/gender';
import {
  formatNewsDay,
  loadItNews,
  type ItNewsBundle,
  type ItNewsItem,
} from '../lib/itNews';
import { getCurrentUserId } from '../lib/storageKeys';
import { miraPortrait } from '../lib/miraSession';

const moodToEmotion = {
  cheer: 'happy',
  care: 'care',
  proud: 'happy',
  nudge: 'neutral',
} as const;

type TabId = FeedSection | 'all';

function avatarFor(post: FeedPost) {
  if (post.author === 'mira') return 'mira';
  if (post.kind === 'dorama') return 'film';
  if (post.kind === 'quote') return 'quote';
  return 'kodshag';
}

export function Feed({
  userName,
  gender,
}: {
  userName?: string;
  gender?: UserGender | null;
}) {
  const g = resolveGender(gender, loadStoredGender(getCurrentUserId()));
  const [tab, setTab] = useState<TabId>('all');
  const [news, setNews] = useState<ItNewsBundle | null>(null);
  const [newsBusy, setNewsBusy] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setNewsBusy(true);
      const bundle = await loadItNews();
      if (!cancelled) {
        setNews(bundle);
        setNewsBusy(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const posts = useMemo(() => {
    const localized = feedPosts.map((post) => ({
      ...post,
      title: post.title ? addressAs(post.title, g) : undefined,
      text: addressAs(post.text, g),
    }));
    if (tab === 'all') return localized;
    return localized.filter((p) => p.section === tab);
  }, [g, tab]);

  const showNews = tab === 'all' || tab === 'news';
  const newsItems: ItNewsItem[] = news?.items ?? [];

  return (
    <div className="section fade-up feed-page">
      <header className="page-head">
        <div className="brand-mark">Лента</div>
        <h1>Вдохновение</h1>
        <p className="muted" style={{ margin: 0 }}>
          {userName
            ? `${userName}, цитаты, Мира, кино и свежие новости IT`
            : 'Цитаты, поддержка, кино и новости IT'}
        </p>
      </header>

      <div className="feed-tabs" role="tablist" aria-label="Разделы ленты">
        {FEED_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`feed-tab${tab === t.id ? ' active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="feed-stream" role="feed" aria-label="Лента">
        {showNews && (
          <section className="feed-block" aria-label="Новости IT">
            {tab === 'all' ? <h2 className="feed-block-title">Новости IT</h2> : null}
            {newsBusy && !newsItems.length ? (
              <p className="muted feed-news-status">Загружаю свежие новости…</p>
            ) : null}
            {!newsBusy && !newsItems.length ? (
              <p className="muted feed-news-status">Пока нет новостей — загляни позже.</p>
            ) : null}
            {news?.updatedAt ? (
              <p className="feed-news-updated muted">
                Обновлено {formatNewsDay(news.updatedAt)}
              </p>
            ) : null}
            {newsItems.map((item, index) => (
              <article
                key={item.id}
                className="feed-item feed-item-news"
                aria-posinset={index + 1}
                aria-setsize={newsItems.length}
              >
                <div className="feed-item-head">
                  <span className="feed-avatar feed-avatar-mark feed-avatar-news" aria-hidden="true">
                    N
                  </span>
                  <div className="feed-meta">
                    <span className="feed-author">{item.source}</span>
                    {item.publishedAt ? (
                      <span className="feed-tag">{formatNewsDay(item.publishedAt)}</span>
                    ) : null}
                  </div>
                </div>
                <h2 className="feed-title">
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                </h2>
                {item.text ? <p className="feed-text">{item.text}</p> : null}
                <a
                  className="feed-news-link"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Читать на Хабре →
                </a>
              </article>
            ))}
          </section>
        )}

        {tab !== 'news' &&
          posts.map((post, index) => {
            const kind = avatarFor(post);
            const emotion = moodToEmotion[post.mood];
            return (
              <article
                key={post.id}
                className={`feed-item feed-item-${post.mood}${
                  kind === 'mira' ? ' feed-item-mira' : ''
                }${post.kind === 'dorama' ? ' feed-item-dorama' : ''}${
                  post.kind === 'quote' ? ' feed-item-quote' : ''
                }`}
                aria-posinset={index + 1}
                aria-setsize={posts.length}
              >
                {tab === 'all' && index === 0 ? (
                  <h2 className="feed-block-title">
                    {post.section === 'quotes'
                      ? 'Цитаты'
                      : post.section === 'mira'
                        ? 'Мира'
                        : 'Кино'}
                  </h2>
                ) : null}
                {tab === 'all' &&
                index > 0 &&
                posts[index - 1]?.section !== post.section ? (
                  <h2 className="feed-block-title">
                    {post.section === 'quotes'
                      ? 'Цитаты'
                      : post.section === 'mira'
                        ? 'Мира'
                        : post.section === 'films'
                          ? 'Кино'
                          : ''}
                  </h2>
                ) : null}

                <div className="feed-item-head">
                  {kind === 'mira' ? (
                    <img
                      className="feed-avatar"
                      src={miraPortrait(emotion)}
                      alt=""
                      width={40}
                      height={40}
                    />
                  ) : (
                    <span
                      className={`feed-avatar feed-avatar-mark${
                        kind === 'quote' ? ' feed-avatar-quote' : ''
                      }${kind === 'film' ? ' feed-avatar-film' : ''}`}
                      aria-hidden="true"
                    >
                      {kind === 'quote' ? '“' : kind === 'film' ? '▶' : 'К'}
                    </span>
                  )}
                  <div className="feed-meta">
                    <span className="feed-author">
                      {kind === 'mira'
                        ? 'Мира'
                        : kind === 'quote'
                          ? post.who || 'Цитата'
                          : kind === 'film'
                            ? 'Кино'
                            : 'Кодшаг'}
                    </span>
                    {post.tag ? <span className="feed-tag">{post.tag}</span> : null}
                    {post.year ? <span className="feed-tag">{post.year}</span> : null}
                  </div>
                </div>
                {post.title ? <h2 className="feed-title">{post.title}</h2> : null}
                <p className={`feed-text${post.kind === 'quote' ? ' feed-text-quote' : ''}`}>
                  {post.kind === 'quote' ? `«${post.text}»` : post.text}
                </p>
                {post.kind === 'quote' && post.who ? (
                  <p className="feed-quote-who">— {post.who}</p>
                ) : null}
                {post.trailerId && post.title ? (
                  <FeedTrailer videoId={post.trailerId} title={post.title} />
                ) : null}
              </article>
            );
          })}
      </div>
    </div>
  );
}
