import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

/** 3C's route: which section the middle of the viewport is in. */
export type Section = 'top' | 'work' | 'about' | 'contact';
export function useSection() {
  const [section, setSection] = useState<Section | null>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = innerHeight * 0.5;
      let current: Section | null = null;
      for (const id of ['top', 'work', 'about', 'contact'] as Section[]) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom > mid) current = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
      setSection(current);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const t = setTimeout(update, 250);
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { clearTimeout(t); removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(frame); };
  }, []);
  return section;
}

/**
 * 3B's glide: one band that holds still on screen while the page scrolls under it, catches the
 * first project's row, then follows the pointer. Reads `.r2-slash` and `.tr-row[data-id]` in `root`.
 */
export function useGlide(root: RefObject<HTMLElement>, band: RefObject<HTMLElement>, firstId: string, hover: string | null) {
  const [arrived, setArrived] = useState(false);
  const [onHero, setOnHero] = useState(true);
  const hoverRef = useRef(hover);
  hoverRef.current = hover;

  useLayoutEffect(() => {
    let frame = 0;
    const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
    const update = () => {
      frame = 0;
      const el = band.current, r = root.current;
      const heroSlash = r?.querySelector<HTMLElement>('.r2-slash');
      const first = r?.querySelector<HTMLElement>(`.tr-row[data-id="${firstId}"]`);
      const target = r?.querySelector<HTMLElement>(`.tr-row[data-id="${hoverRef.current ?? firstId}"]`);
      if (!r || !el || !heroSlash || !first || !target) return;
      const s = scrollY, base = r.getBoundingClientRect();
      const h = heroSlash.getBoundingClientRect(), f = first.getBoundingClientRect();
      const distance = f.top - h.top, done = s >= distance - 12;
      const p = Math.min(1, Math.max(0, s / (distance - 12)));
      const to = done ? target.getBoundingClientRect() : f;
      const o = 24;
      const left = lerp(h.left - o, to.left - o, p) - base.left;
      const right = lerp(h.right + o, to.right + o, p) - base.left;
      const top = lerp(h.top, to.top, p) - base.top;
      el.style.transform = `translate(${left}px, ${top}px) skewX(var(--slash-skew))`;
      el.style.width = `${right - left}px`;
      el.style.height = `${lerp(h.height, to.height, p)}px`;
      el.dataset.moving = done ? 'hover' : 'scroll';
      setArrived(done);
      setOnHero(s < h.height * 0.6);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    document.fonts?.ready.then(queue);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(frame); };
  }, [root, band, firstId]);

  useEffect(() => { requestAnimationFrame(() => dispatchEvent(new Event('scroll'))); }, [hover]);
  return { arrived, onHero };
}
