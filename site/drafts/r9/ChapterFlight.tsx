import { useEffect, useRef } from 'react';
import { cases, projects } from '../data';
import { Photo, projectPhoto } from '../mood/kit';
import './chapters.css';

const motionOff = () => document.documentElement.dataset.motion === 'off';

export type Numerals = 'still' | 'parallax' | 'counter';

/**
 * 8C + 8D. 8D's chapters (towering red numeral, italic summary, soft-edged photo) on 8C's flight:
 * the section holds still and the chapters travel sideways as you scroll down, a red line filling.
 * numerals: 'still' rides with its chapter; 'parallax' drifts slower than the chapter;
 * 'counter' is one big numeral held on the left that rolls to the chapter in view.
 * Motion off or narrow screens: 8D's chapters, stacked.
 */
export function ChapterFlight({ numerals }: { numerals: Numerals }) {
  const sec = useRef<HTMLDivElement | null>(null);
  const track = useRef<HTMLOListElement | null>(null);
  const line = useRef<HTMLSpanElement | null>(null);
  const counter = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const s = sec.current!, t = track.current!, l = line.current!;
    const narrow = matchMedia('(max-width: 900px)');
    let frame = 0, travel = 0, on = false, shown = -1;
    let chapters: { el: HTMLElement; num: HTMLElement; left: number; width: number }[] = [];
    const measure = () => {
      on = !motionOff() && !narrow.matches;
      s.classList.toggle('is-pinned', on);
      t.style.transform = '';
      chapters.forEach((c) => (c.num.style.translate = ''));
      if (!on) { s.style.height = ''; return; }
      travel = t.scrollWidth - t.clientWidth;
      s.style.height = `${travel + innerHeight}px`;
      chapters = [...t.querySelectorAll<HTMLElement>('.w9-ch')].map((el) => ({
        el, num: el.querySelector<HTMLElement>('.w9-num')!, left: el.offsetLeft, width: el.offsetWidth,
      }));
      shown = -1;
      update();
    };
    const update = () => {
      frame = 0;
      if (!on) return;
      const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / travel));
      const x = -p * travel;
      t.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      l.style.transform = `scaleX(${p.toFixed(4)})`;
      const mid = t.clientWidth / 2;
      if (numerals === 'parallax') {
        for (const c of chapters) {
          const off = c.left + c.width / 2 + x - mid;
          c.num.style.translate = `${Math.max(-90, Math.min(20, -off * 0.15)).toFixed(1)}px 0`;
        }
      }
      if (numerals === 'counter') {
        let best = 0, dist = Infinity;
        chapters.forEach((c, i) => {
          const d = Math.abs(c.left + c.width / 2 + x - mid);
          if (d < dist) { dist = d; best = i; }
        });
        if (best !== shown && counter.current) {
          const up = best > shown;
          shown = best;
          counter.current.textContent = projects[best].number;
          counter.current.animate(
            [{ transform: `translateY(${up ? 28 : -28}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
            { duration: 320, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
          );
        }
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    measure();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', measure);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', measure); cancelAnimationFrame(frame); };
  }, [numerals]);

  return (
    <div className={`w9 w9--${numerals}`} ref={sec}>
      <div className="w9-stage">
        <div className="w9-head micro-label">
          <span>Selected work</span>
          <span>{String(projects.length).padStart(2, '0')} chapters · on GitHub</span>
        </div>
        <div className="w9-body">
          {numerals === 'counter' && <span className="w9-counter m-didone" ref={counter} aria-hidden="true">{projects[0].number}</span>}
          <div className="w9-view">
          <ol className="w9-track" ref={track}>
            <li className="w9-intro">
              <p className="m-didone">{projects.length === 5 ? 'Five' : projects.length} chapters,<br /><em>each built to hold.</em></p>
              <span className="w9-hint">Keep scrolling</span>
            </li>
            {projects.map((p) => {
              const n = cases[p.id];
              return (
                <li key={p.id} className="w9-ch">
                  <a className="w9-link" href={p.href} data-case={p.id}>
                    <span className="w9-num m-didone" aria-hidden="true">{p.number}</span>
                    <span className="w9-text">
                      <span className="w9-meta">{p.discipline}, {p.year}</span>
                      <span className="w9-title m-didone">{p.title}</span>
                      <span className="w9-sum">{n.summary}</span>
                      <span className="w9-stack">{n.stack}</span>
                      <span className="w9-go">Read the case study</span>
                    </span>
                    <span className="w9-img"><Photo name={projectPhoto[p.id]} /></span>
                  </a>
                </li>
              );
            })}
          </ol>
          </div>
        </div>
        <span className="w9-line"><span ref={line} /></span>
      </div>
    </div>
  );
}
