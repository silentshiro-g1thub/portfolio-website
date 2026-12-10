import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { featured, projects } from '../data';
import { NameStage } from '../r2/NameStage';
import { Lower } from '../r2/Lower';
import { TravelIndex } from './TravelIndex';
import './b.css';

// 3B. Continuous: one band, never two. It holds still on screen while the page scrolls under it,
// catches the first project as that row arrives, then rides with the list and follows the pointer.
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

function Draft3B() {
  const main = useRef<HTMLDivElement | null>(null);
  const band = useRef<HTMLDivElement | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [arrived, setArrived] = useState(false);
  const [onHero, setOnHero] = useState(true);
  const hoverRef = useRef<string | null>(null);
  hoverRef.current = hover;

  useLayoutEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = main.current, el = band.current;
      const heroSlash = root?.querySelector<HTMLElement>('.r2-slash');
      const target = root?.querySelector<HTMLElement>(`.tr-row[data-id="${hoverRef.current ?? featured.id}"]`);
      const first = root?.querySelector<HTMLElement>(`.tr-row[data-id="${featured.id}"]`);
      if (!root || !el || !heroSlash || !target || !first) return;
      const s = window.scrollY;
      const h = heroSlash.getBoundingClientRect();
      const f = first.getBoundingClientRect();
      const distance = f.top - h.top; // both move with the page, so this is constant
      const p = Math.min(1, Math.max(0, s / (distance - 12)));
      const to = s < distance - 12 ? f : target.getBoundingClientRect();
      const overhang = 24;
      // Positions are in page coordinates (the band is absolute inside main).
      const top = lerp(h.top, to.top, p) + s;
      const height = lerp(h.height, to.height, p);
      const left = lerp(h.left - overhang, to.left - overhang, p);
      const right = lerp(h.right + overhang, to.right + overhang, p);
      el.style.transform = `translate(${left}px, ${top}px) skewX(var(--slash-skew))`;
      el.style.width = `${right - left}px`;
      el.style.height = `${height}px`;
      el.dataset.moving = s < distance - 12 ? "scroll" : "hover";
      setArrived(s >= distance - 12);
      setOnHero(s < h.height * 0.6);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    document.fonts?.ready.then(queue);
    return () => { window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => { requestAnimationFrame(() => window.dispatchEvent(new Event('scroll'))); }, [hover]);

  const active = arrived ? hover ?? featured.id : null;
  return (
    <ThemeRoot as="main" className="tr tb">
      <div className="tb-wrap" ref={main}>
        <div className="tb-band" ref={band} aria-hidden="true" />
        <NameStage enter={false} slashClassName={`tb-hero-slash${onHero ? ' is-on' : ''}`} />
        <Lower index={<TravelIndex projects={projects} active={active} onHover={setHover} className="tb-index" />} />
      </div>
    </ThemeRoot>
  );
}

mount(Draft3B);
