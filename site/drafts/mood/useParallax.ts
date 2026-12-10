import { useEffect } from 'react';

/**
 * Scroll and pointer parallax for everything inside `root`.
 * `data-speed`: positive lags behind the scroll (background), negative runs ahead (foreground).
 *   Offset is measured from when the element's parent is centred in the viewport.
 * `data-depth`: pixels the element drifts as the pointer moves across the screen.
 * Off when the drafts' motion setting is off (it follows the system's reduced-motion setting by default).
 */
export function useParallax() {
  useEffect(() => {
    if (document.documentElement.dataset.motion === 'off') return;
    let frame = 0;
    let mx = 0, my = 0;
    const scrollEls = () => [...document.querySelectorAll<HTMLElement>('[data-speed]')];
    const depthEls = () => [...document.querySelectorAll<HTMLElement>('[data-depth]')];
    const update = () => {
      frame = 0;
      const vh = innerHeight;
      for (const el of scrollEls()) {
        // Zero when the parent is centred in the viewport, or at the top of the page for parents
        // that start above the centre (the hero), so nothing is displaced on load.
        const host = el.parentElement!.getBoundingClientRect();
        const anchor = Math.max(0, host.top + scrollY + host.height / 2 - vh / 2);
        el.style.setProperty('--sy', `${((scrollY - anchor) * Number(el.dataset.speed)).toFixed(1)}px`);
      }
      for (const el of depthEls()) {
        const d = Number(el.dataset.depth);
        el.style.setProperty('--mx', `${(mx * d).toFixed(1)}px`);
        el.style.setProperty('--my', `${(my * d).toFixed(1)}px`);
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onMove = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; queue(); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    addEventListener('pointermove', onMove, { passive: true });
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, []);
}
