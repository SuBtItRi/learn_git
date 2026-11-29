import { useState } from 'react';

export function FeedTrailer({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);
  const thumb = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  if (playing) {
    return (
      <div className="feed-trailer">
        <iframe
          className="feed-trailer-frame"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={`Трейлер: ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="feed-trailer feed-trailer-poster"
      onClick={() => setPlaying(true)}
      aria-label={`Смотреть трейлер: ${title}`}
    >
      <img src={thumb} alt="" className="feed-trailer-thumb" loading="lazy" />
      <span className="feed-trailer-play" aria-hidden="true">
        ▶
      </span>
      <span className="feed-trailer-label">Трейлер</span>
    </button>
  );
}
