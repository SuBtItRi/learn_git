/** Opens the trailer on YouTube — more reliable than embeds on iPhone (no Google login wall). */
export function FeedTrailer({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const thumb = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <a
      className="feed-trailer feed-trailer-poster"
      href={watchUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Смотреть трейлер на YouTube: ${title}`}
    >
      <img src={thumb} alt="" className="feed-trailer-thumb" loading="lazy" />
      <span className="feed-trailer-play" aria-hidden="true">
        ▶
      </span>
      <span className="feed-trailer-label">Трейлер на YouTube</span>
    </a>
  );
}
