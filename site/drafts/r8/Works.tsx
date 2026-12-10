import { useEffect, useRef } from 'react';
import { cases, projects } from '../data';
import { Photo, projectPhoto } from '../mood/kit';
import type { WorkKit } from '../r5/IcarusPage';
import { TravelIndex } from '../r3/TravelIndex';
import './work.css';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const motionOff = () => document.documentElement.dataset.motion === 'off';

function Head({ label }: { label: string }) {
  return (
    <div className="w8-head micro-label">
      <span>Selected work</span>
      <span>{String(projects.length).padStart(2, '0')} {label}</span>
    </div>
  );
}

/**
 * 8A. The list stays, set in Didone, and a tinted photograph follows the pointer over it.
 * One rAF loop eases the image toward the pointer with delta time, and only runs while it's moving.
 */
export function CursorWork({ active, onHover }: WorkKit) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const box = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const w = wrap.current!, el = box.current!;
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0, last = 0, fresh = true;
    const put = () => { el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${((tx - x) * 0.02).toFixed(2)}deg)`; };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-dt * 10);
      x += (tx - x) * k; y += (ty - y) * k;
      put();
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = w.getBoundingClientRect();
      tx = e.clientX - r.left; ty = e.clientY - r.top;
      if (fresh || motionOff()) { x = tx; y = ty; fresh = false; put(); return; }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    const leave = () => { fresh = true; };
    w.addEventListener('pointermove', move, { passive: true });
    w.addEventListener('pointerleave', leave);
    return () => { w.removeEventListener('pointermove', move); w.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="w8a" ref={wrap}>
      <TravelIndex projects={projects} active={active} onHover={onHover} className="w8a-index" />
      <div className="w8a-peek" ref={box} aria-hidden="true">
        {projects.map((p) => (
          <div key={p.id} className={`w8a-peek-img${active === p.id ? ' is-on' : ''}`}><Photo name={projectPhoto[p.id]} /></div>
        ))}
      </div>
    </div>
  );
}

/** 8B. Plates: a staggered two-column folio of tinted photographs with museum captions. */
export function PlatesWork() {
  return (
    <div className="w8b">
      <Head label="plates" />
      <ul className="w8b-list">
        {projects.map((p, i) => (
          <li key={p.id}>
            <a className="w8b-plate" href={p.href} data-case={p.id}>
              <span className="w8b-frame"><Photo name={projectPhoto[p.id]} data-speed={-0.06} /></span>
              <span className="w8b-cap">
                <span className="w8b-no">Plate {ROMAN[i]}</span>
                <span className="w8b-title m-didone">{p.title}</span>
                <span className="w8b-meta">{p.discipline}, {p.year}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * 8C. Flight: the section holds still and the plates travel sideways as you scroll down, with a
 * red line filling under them. Motion off or narrow screens: a row you swipe or scroll sideways.
 */
export function FlightWork() {
  const sec = useRef<HTMLDivElement | null>(null);
  const track = useRef<HTMLUListElement | null>(null);
  const line = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const s = sec.current!, t = track.current!, l = line.current!;
    const narrow = matchMedia('(max-width: 900px)');
    let frame = 0, travel = 0, on = false;
    const measure = () => {
      on = !motionOff() && !narrow.matches;
      s.classList.toggle('is-pinned', on);
      if (!on) { s.style.height = ''; t.style.transform = ''; return; }
      travel = t.scrollWidth - t.clientWidth;
      s.style.height = `${travel + innerHeight}px`;
      update();
    };
    const update = () => {
      frame = 0;
      if (!on) return;
      const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / travel));
      t.style.transform = `translate3d(${(-p * travel).toFixed(1)}px, 0, 0)`;
      l.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    measure();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', measure);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', measure); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div className="w8c" ref={sec}>
      <div className="w8c-stage">
        <Head label="projects" />
        <ul className="w8c-track" ref={track}>
          <li className="w8c-intro">
            <p className="m-didone">Six flights<br /><em>toward the light.</em></p>
            <span className="micro-label">Keep scrolling</span>
          </li>
          {projects.map((p) => (
            <li key={p.id}>
              <a className="w8c-card" href={p.href} data-case={p.id}>
                <span className="w8c-img"><Photo name={projectPhoto[p.id]} /></span>
                <span className="w8c-num m-didone">{p.number}</span>
                <span className="w8c-title m-didone">{p.title}</span>
                <span className="w8c-meta">{p.discipline}, {p.year}</span>
              </a>
            </li>
          ))}
        </ul>
        <span className="w8c-line"><span ref={line} /></span>
      </div>
    </div>
  );
}

/** 8D. Chapters: each project a band with a towering red numeral, its summary and a soft-edged photo. */
export function ChaptersWork() {
  return (
    <div className="w8d">
      <Head label="chapters" />
      <ol className="w8d-list">
        {projects.map((p) => (
          <li key={p.id}>
            <a className="w8d-ch" href={p.href} data-case={p.id}>
              <span className="w8d-num m-didone" aria-hidden="true">{p.number}</span>
              <span className="w8d-text">
                <span className="w8d-meta">{p.discipline}, {p.year}</span>
                <span className="w8d-title m-didone">{p.title}</span>
                <span className="w8d-sum">{cases[p.id].summary}</span>
                <span className="w8d-go">Read the case study</span>
              </span>
              <span className="w8d-img"><Photo name={projectPhoto[p.id]} data-speed={-0.08} /></span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** 8E. The hall: each project stands in an arched niche with a plinth label, like statues in a gallery. */
export function NichesWork() {
  return (
    <div className="w8e">
      <Head label="in the hall" />
      <ul className="w8e-list">
        {projects.map((p, i) => (
          <li key={p.id}>
            <a className="w8e-niche" href={p.href} data-case={p.id}>
              <span className="w8e-arch"><Photo name={projectPhoto[p.id]} /></span>
              <span className="w8e-plinth">
                <span className="w8e-no">{ROMAN[i]}</span>
                <span className="w8e-title m-didone">{p.title}</span>
                <span className="w8e-meta">{p.discipline}, {p.year}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
