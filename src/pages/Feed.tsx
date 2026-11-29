import { useMemo } from 'react';
import { FeedTrailer } from '../components/FeedTrailer';
import { feedPosts } from '../data/feed';
import {
  addressAs,
  loadStoredGender,
  resolveGender,
  type UserGender,
} from '../lib/gender';
import { getCurrentUserId } from '../lib/storageKeys';
import { miraPortrait } from '../lib/miraSession';

const moodToEmotion = {
  cheer: 'happy',
  care: 'care',
  proud: 'happy',
  nudge: 'neutral',
} as const;

export function Feed({
  userName,
  gender,
}: {
  userName?: string;
  gender?: UserGender | null;
}) {
  const g = resolveGender(gender, loadStoredGender(getCurrentUserId()));
  const posts = useMemo(
    () =>
      feedPosts.map((post) => ({
        ...post,
        title: post.title ? addressAs(post.title, g) : undefined,
        text: addressAs(post.text, g),
      })),
    [g],
  );

  return (
    <div className="section fade-up feed-page">
      <header className="page-head">
        <div className="brand-mark">Лента</div>
        <h1>Мотивация</h1>
        <p className="muted" style={{ margin: 0 }}>
          {userName
            ? `${userName}, поддержка от Миры и дорамы про код — листай ленту`
            : 'Поддержка и дорамы про IT и кодинг'}
        </p>
      </header>

      <div className="feed-stream" role="feed" aria-label="Мотивационная лента">
        {posts.map((post, index) => {
          const fromMira = post.author === 'mira';
          const isDorama = post.kind === 'dorama';
          const emotion = moodToEmotion[post.mood];
          return (
            <article
              key={post.id}
              className={`feed-item feed-item-${post.mood}${fromMira ? ' feed-item-mira' : ''}${
                isDorama ? ' feed-item-dorama' : ''
              }`}
              aria-posinset={index + 1}
              aria-setsize={posts.length}
            >
              <div className="feed-item-head">
                {fromMira ? (
                  <img
                    className="feed-avatar"
                    src={miraPortrait(emotion)}
                    alt=""
                    width={40}
                    height={40}
                  />
                ) : (
                  <span className="feed-avatar feed-avatar-mark" aria-hidden="true">
                    {isDorama ? '▶' : 'К'}
                  </span>
                )}
                <div className="feed-meta">
                  <span className="feed-author">
                    {isDorama ? 'Дорама' : fromMira ? 'Мира' : 'Кодшаг'}
                  </span>
                  {post.tag ? <span className="feed-tag">{post.tag}</span> : null}
                  {post.year ? <span className="feed-tag">{post.year}</span> : null}
                </div>
              </div>
              {post.title ? <h2 className="feed-title">{post.title}</h2> : null}
              <p className="feed-text">{post.text}</p>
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
