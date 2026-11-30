/** Lift Mira sheet above the keyboard via --kb-inset.
 *  Overlay stays full-bleed (left/right/width untouched).
 */
export function bindVisualViewport(): () => void {
  const root = document.documentElement;

  const sync = () => {
    const vv = window.visualViewport;
    if (!vv) {
      root.style.setProperty('--kb-inset', '0px');
      return;
    }

    // How much of the layout viewport is covered below the visible area
    const covered = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    root.style.setProperty('--kb-inset', `${covered}px`);

    if (window.scrollX) window.scrollTo(0, window.scrollY || 0);
    if (root.scrollLeft) root.scrollLeft = 0;
    if (document.body?.scrollLeft) document.body.scrollLeft = 0;
  };

  sync();
  const vv = window.visualViewport;
  if (!vv) return () => undefined;

  vv.addEventListener('resize', sync);
  vv.addEventListener('scroll', sync);
  window.addEventListener('orientationchange', sync);
  window.addEventListener('resize', sync);

  return () => {
    vv.removeEventListener('resize', sync);
    vv.removeEventListener('scroll', sync);
    window.removeEventListener('orientationchange', sync);
    window.removeEventListener('resize', sync);
  };
}
