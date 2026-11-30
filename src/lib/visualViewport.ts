/** Resize Mira overlay vertically for the iOS keyboard.
 *  Never touch width / offsetLeft — that squeezes the UI to the left.
 */
export function bindVisualViewport(): () => void {
  const root = document.documentElement;

  const resetScrollX = () => {
    if (window.scrollX) window.scrollTo(0, window.scrollY || 0);
    if (root.scrollLeft) root.scrollLeft = 0;
    if (document.body?.scrollLeft) document.body.scrollLeft = 0;
  };

  const sync = () => {
    const vv = window.visualViewport;
    if (!vv) {
      root.style.setProperty('--vv-top', '0px');
      root.style.setProperty('--vv-height', '100dvh');
      return;
    }

    root.style.setProperty('--vv-top', `${Math.max(0, vv.offsetTop)}px`);
    root.style.setProperty('--vv-height', `${vv.height}px`);
    resetScrollX();
  };

  sync();
  const vv = window.visualViewport;
  if (!vv) return () => undefined;

  vv.addEventListener('resize', sync);
  vv.addEventListener('scroll', sync);
  window.addEventListener('orientationchange', sync);
  window.addEventListener('scroll', resetScrollX, { passive: true });

  return () => {
    vv.removeEventListener('resize', sync);
    vv.removeEventListener('scroll', sync);
    window.removeEventListener('orientationchange', sync);
    window.removeEventListener('scroll', resetScrollX);
  };
}
