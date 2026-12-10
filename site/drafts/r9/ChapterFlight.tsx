import { useEffect, useRef } from 'react';
import { cases, languages, projects } from '../data';
import { img, Photo, projectPhoto, projectShot } from '../mood/kit';
import './chapters.css';

const motionOff = () => document.documentElement.dataset.motion === 'off';

export type Numerals = 'still' | 'parallax' | 'counter';

/** What fills the space around the chapters (round 10). Paper pieces are cut from photographs. */
export interface Fill {
  /** Each chapter's text sits on a torn scrap of crumpled paper. */
  scrap?: boolean;
  /** A torn white sliver tapes each photo down. */
  tape?: boolean;
  /** Above each chapter: the repository and its languages, as GitHub counts them. */
  note?: boolean;
  /** Under each chapter: a torn sliver. */
  sliver?: boolean;
  /** Torn pieces scattered above and below the chapters, drifting at half speed. */
  drift?: boolean;
  /** Black torn paper closing in from the top and the bottom of the section. */
  frame?: boolean;
  /** Crumpled paper behind the whole section. */
  wall?: boolean;
}

/** A torn outline for clip-path: small irregular bites along every edge, the same every time for a seed. */
export function torn(seed: number) {
  let s = seed * 7919;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const p: string[] = [];
  for (let i = 0; i <= 40; i++) p.push(`${i * 2.5}% ${(r() * 3.2).toFixed(1)}%`);
  for (let i = 1; i < 20; i++) p.push(`${(100 - r() * 1.6).toFixed(1)}% ${i * 5}%`);
  for (let i = 40; i >= 0; i--) p.push(`${i * 2.5}% ${(100 - r() * 3.2).toFixed(1)}%`);
  for (let i = 19; i >= 1; i--) p.push(`${(r() * 1.6).toFixed(1)}% ${i * 5}%`);
  return `polygon(${p.join(', ')})`;
}

/** Torn pieces for the drift layer: [file, left in vw, top or bottom band, width in vw, rotation]. */
const DRIFT: [string, number, 't' | 'b', number, number][] = [
  ['strip-2', 6, 't', 24, -3], ['strip-3', 38, 'b', 11, 8], ['strip-1', 62, 't', 30, 2], ['strip-2', 96, 'b', 26, -4],
  ['strip-3', 130, 't', 9, -12], ['strip-1', 158, 'b', 28, 3], ['strip-2', 196, 't', 22, 1], ['strip-3', 232, 'b', 12, 14],
  ['strip-1', 262, 't', 26, -2], ['strip-2', 300, 'b', 24, 4], ['strip-3', 336, 't', 10, -6], ['strip-1', 362, 'b', 30, -1],
];

/**
 * 8C + 8D. 8D's chapters (towering red numeral, italic summary, soft-edged photo) on 8C's flight:
 * the section holds still and the chapters travel sideways as you scroll down, a red line filling.
 * numerals: 'still' rides with its chapter; 'parallax' drifts slower than the chapter;
 * 'counter' is one big numeral held on the left that rolls to the chapter in view.
 * Motion off or narrow screens: 8D's chapters, stacked.
 */
export function ChapterFlight({ numerals, fill = {} }: { numerals: Numerals; fill?: Fill }) {
  const sec = useRef<HTMLDivElement | null>(null);
  const track = useRef<HTMLOListElement | null>(null);
  const line = useRef<HTMLSpanElement | null>(null);
  const counter = useRef<HTMLSpanElement | null>(null);
  const drift = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const s = sec.current!, t = track.current!, l = line.current!;
    const narrow = matchMedia('(max-width: 900px)');
    let frame = 0, travel = 0, on = false, shown = -1;
    let chapters: { el: HTMLElement; num: HTMLElement; left: number; width: number }[] = [];
    const measure = () => {
      on = !motionOff() && !narrow.matches;
      s.classList.toggle('is-pinned', on);
      t.style.transform = '';
      if (drift.current) drift.current.style.transform = '';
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
      if (drift.current) drift.current.style.transform = `translate3d(${(x * 0.55).toFixed(1)}px, 0, 0)`;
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
    <div className={`w9 w9--${numerals}${Object.entries(fill).filter(([, v]) => v).map(([k]) => ` w9--${k}`).join('')}`} ref={sec}>
      <div className="w9-stage">
        {fill.frame && <>
          <img className="w9-frame w9-frame--top" src={img('paper/band-black')} alt="" />
          <img className="w9-frame w9-frame--bottom" src={img('paper/band-black')} alt="" />
        </>}
        {fill.drift && (
          <div className="w9-drift" ref={drift} aria-hidden="true">
            {DRIFT.map(([f, left, band, w, rot], i) => (
              <img key={i} className={band === 't' ? 'is-t' : 'is-b'} src={img(`paper/${f}`)} alt="" style={{ left: `${left}vw`, width: `${w}vw`, rotate: `${rot}deg`, [band === 't' ? 'top' : 'bottom']: `${band === 't' ? 9 + (i % 3) * 2 : 7 + (i % 2) * 3}%` }} />
            ))}
          </div>
        )}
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
            {projects.map((p, i) => {
              const n = cases[p.id];
              const langs = languages[p.id] ?? [];
              return (
                <li key={p.id} className="w9-ch">
                  {fill.note && (
                    <div className="w9-note">
                      <span className="w9-repo">{p.href.replace('https://github.com/', '')}</span>
                      <span className="w9-bar" role="img" aria-label={`Languages: ${langs.map(([l, v]) => `${l} ${v}%`).join(', ')}`}>
                        {langs.map(([l, v], j) => <span key={l} className={`w9-bar-${Math.min(j, 3)}`} style={{ flexGrow: v }} />)}
                      </span>
                      <span className="w9-legend" aria-hidden="true">{langs.slice(0, 3).map(([l, v]) => `${l} ${v}%`).join(' · ')}</span>
                    </div>
                  )}
                  <a className="w9-link" href={p.href} data-case={p.id}>
                    <span className="w9-num m-didone" aria-hidden="true">{p.number}</span>
                    <span className="w9-text">
                      {fill.scrap && <span className="w9-scrap" aria-hidden="true"><span style={{ clipPath: torn(i + 3) }} /></span>}
                      <span className="w9-meta">{p.discipline}, {p.year}</span>
                      <span className="w9-title m-didone">{p.title}</span>
                      <span className="w9-sum">{n.summary}</span>
                      <span className="w9-stack">{n.stack}</span>
                      <span className="w9-go">Read the case study</span>
                    </span>
                    <span className="w9-fig">
                      {projectShot[p.id]
                        ? <span className="w9-img is-shot"><img src={img(projectShot[p.id])} alt={`${p.title}, screenshot`} loading="lazy" decoding="async" /></span>
                        : <span className="w9-img"><Photo name={projectPhoto[p.id]} /></span>}
                      {fill.tape && <img className="w9-tape" src={img('paper/strip-2')} alt="" />}
                    </span>
                  </a>
                  {fill.sliver && <img className="w9-sliver" src={img(i % 2 ? 'paper/strip-2' : 'paper/strip-1')} alt="" />}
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
