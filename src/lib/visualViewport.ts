/** Keep fixed UI sized to the visible area when the iOS keyboard opens.
 *  Do NOT shift with offsetLeft — that causes a horizontal gap on iPhone.
 */
export function bindVisualViewport(): () => void {
  const root = document.documentElement;

  const resetScrollX = () => {
    if (window.scrollX !== 0) window.scrollTo(0, window.scrollY);
    if (root.scrollLeft) root.scrollLeft = 0;
    if (document.body?.scrollLeft) document.body.scrollLeft = 0;
  };

  const sync = () => {
    const vv = window.visualViewport;
    if (!vv) {
      root.style.setProperty('--vv-top', '0px');
      root.style.setProperty('--vv-height', '100dvh');
      root.style.setProperty('--vv-width', '100%');
      return;
    }

    // Vertical only: pin overlay to the visible viewport above the keyboard
    root.style.setProperty('--vv-top', `${vv.offsetTop}px`);
    root.style.setProperty('--vv-height', `${vv.height}px`);
    root.style.setProperty('--vv-width', `${vv.width}px`);

    // If iOS panned sideways (focus-zoom), yank scroll back
    if (vv.offsetLeft !== 0) resetScrollX();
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
