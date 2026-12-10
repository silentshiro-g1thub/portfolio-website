import { useEffect, useRef, useState } from 'react';

/**
 * 2E's travel logic: the hero slash shows after a short delay (the load moment) and only while the
 * hero is mostly in view; otherwise the list's active row carries it.
 */
export function useTravel(firstId: string) {
  const hero = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 250);
    const io = new IntersectionObserver(([e]) => setHeroInView(e.intersectionRatio > 0.45), { threshold: [0, 0.45, 1] });
    if (hero.current) io.observe(hero.current);
    return () => { clearTimeout(t); io.disconnect(); };
  }, []);

  return {
    heroRef: (el: HTMLElement | null) => { hero.current = el; },
    heroSlashOn: ready && heroInView,
    active: heroInView ? null : hover ?? firstId,
    hover,
    setHover,
  };
}
