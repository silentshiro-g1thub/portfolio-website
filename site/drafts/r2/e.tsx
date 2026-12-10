import { useEffect, useRef, useState } from 'react';
import { ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { featured, projects } from '../data';
import { NameStage } from './NameStage';
import { Lower } from './Lower';
import './e.css';

// 2E. The slash travels: there is only ever one on screen. While the hero is in view it carries the
// featured project; scroll to the list and it leaves the hero and lands on that project's row, then
// follows your pointer.
function Draft2E() {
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

  const heroSlash = ready && heroInView;
  const active = heroInView ? null : hover ?? featured.id;

  return (
    <ThemeRoot as="main" className="r2e">
      <NameStage heroRef={(el) => { hero.current = el; }} enter={false} slashClassName={heroSlash ? '' : 'is-gone'} />
      <Lower
        index={
          <nav className="pf-index" aria-label="All work">
            <div className="pf-index__head micro-label pf-muted"><span>All work</span><span>06 projects</span></div>
            <ul className="pf-index__list" onMouseLeave={() => setHover(null)}>
              {projects.map((p) => (
                <li key={p.id}>
                  <a
                    className={`pf-row r2e-row${active === p.id ? ' is-active' : ''}`}
                    href={p.href}
                    onMouseEnter={() => setHover(p.id)}
                    onFocus={() => setHover(p.id)}
                  >
                    <span className="pf-row__num">{p.number}</span>
                    <span className="pf-row__title">{p.title}</span>
                    <span className="pf-row__meta micro-label pf-muted">{p.discipline}<br />{p.year}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
    </ThemeRoot>
  );
}

mount(Draft2E);
