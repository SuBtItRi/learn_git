/** Keep fixed UI aligned when iOS keyboard / pinch pans visualViewport. */
export function bindVisualViewport(): () => void {
  const root = document.documentElement;

  const sync = () => {
    const vv = window.visualViewport;
    if (!vv) {
      root.style.setProperty('--vv-left', '0px');
      root.style.setProperty('--vv-top', '0px');
      root.style.setProperty('--vv-height', '100dvh');
      return;
    }
    // Counteract horizontal pan from focus-zoom
    root.style.setProperty('--vv-left', `${vv.offsetLeft}px`);
    root.style.setProperty('--vv-top', `${vv.offsetTop}px`);
    root.style.setProperty('--vv-height', `${vv.height}px`);
  };

  sync();
  const vv = window.visualViewport;
  if (!vv) return () => undefined;

  vv.addEventListener('resize', sync);
  vv.addEventListener('scroll', sync);
  window.addEventListener('orientationchange', sync);

  return () => {
    vv.removeEventListener('resize', sync);
    vv.removeEventListener('scroll', sync);
    window.removeEventListener('orientationchange', sync);
  };
}
