const iconSrc = `${import.meta.env.BASE_URL}icon-192.png`;

/** Soft branded wait screen while Firebase restores the session. */
export function BootSplash() {
  return (
    <div className="app-shell app-shell-auth">
      <div className="boot-splash" role="status" aria-live="polite" aria-busy="true">
        <div className="boot-splash-glow" aria-hidden="true" />
        <img className="boot-splash-icon" src={iconSrc} alt="" width={88} height={88} />
        <p className="boot-splash-brand">Кодшаг</p>
        <p className="boot-splash-line">Открываем твой путь…</p>
        <div className="boot-splash-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
