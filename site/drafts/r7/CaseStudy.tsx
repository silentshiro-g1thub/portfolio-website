import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { SpecTable } from '../../../src';
import { cases, featured, projects } from '../data';
import { img, Photo, projectPhoto, projectShot } from '../mood/kit';
import './case.css';

const motionOff = () => document.documentElement.dataset.motion === 'off';
const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)';

/** Transform that maps the full-screen flood onto an element's box, skewed like the slash. */
const onto = (r: DOMRect) => {
  const sx = (r.width + 48) / innerWidth, sy = r.height / innerHeight;
  return `translate(${r.left - 24}px, ${r.top}px) scale(${sx}, ${sy}) skewX(-12deg)`;
};

/**
 * Clicking the slash or a project opens its case study: the red band grows from where you clicked
 * to fill the screen (transform only), the page opens on top, and closing folds it back.
 */
export function useCaseStudy(): { onClickCapture: (e: MouseEvent) => void; overlay: ReactNode } {
  const flood = useRef<HTMLDivElement | null>(null);
  const sheet = useRef<HTMLDivElement | null>(null);
  const origin = useRef<HTMLAnchorElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [shown, setShown] = useState(false);

  const open = (id: string, from: HTMLAnchorElement | null) => {
    origin.current = from;
    setOpenId(id);
    document.documentElement.style.overflow = 'hidden';
    const el = flood.current!;
    el.hidden = false;
    if (motionOff() || !from || document.hidden) { el.style.transform = 'none'; setShown(true); return; }
    el.animate([{ transform: onto(from.getBoundingClientRect()) }, { transform: 'none' }], { duration: 520, easing: EASE, fill: 'forwards' })
      .finished.then(() => setShown(true));
  };

  const close = () => {
    const el = flood.current!;
    setShown(false);
    const done = () => {
      el.hidden = true; el.getAnimations().forEach((a) => a.cancel()); el.style.transform = '';
      setOpenId(null); document.documentElement.style.overflow = ''; origin.current?.focus();
    };
    const from = origin.current;
    if (motionOff() || !from || document.hidden) { done(); return; }
    el.animate([{ transform: 'none' }, { transform: onto(from.getBoundingClientRect()) }], { duration: 440, easing: EASE, fill: 'forwards' })
      .finished.then(done);
  };

  const onClickCapture = (e: MouseEvent) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a.r2-slash, a.tr-row, a[data-case]');
    if (!link || openId) return;
    e.preventDefault();
    open(link.dataset.case ?? link.dataset.id ?? featured.id, link);
  };

  useEffect(() => {
    if (!shown) return;
    sheet.current?.querySelector<HTMLElement>('.cs-close')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const p = openId ? projects.find((x) => x.id === openId)! : null;
  const n = openId ? cases[openId] : null;
  const next = p ? projects[(projects.indexOf(p) + 1) % projects.length] : null;

  const overlay = (
    <>
      <div className="cs-flood" ref={flood} hidden aria-hidden="true" />
      {p && n && next && (
        <div className={`cs-sheet${shown ? ' is-on' : ''}`} ref={sheet} role="dialog" aria-modal="true" aria-labelledby="cs-title">
          <div className="cs-bar">
            <button type="button" className="cs-close" onClick={close}>Back to all work</button>
            <span className="cs-meta">{p.discipline}, {p.year}</span>
          </div>
          <div className="cs-body">
            <div className="cs-text">
              <span className="cs-num">{p.number}</span>
              <h2 id="cs-title" className="cs-title m-didone">{p.title}</h2>
              <p className="cs-lede m-didone">{n.summary}</p>
              <SpecTable items={[{ label: 'Built with', value: n.stack }, { label: 'Made for', value: n.role }, { label: 'Result', value: n.result }, { label: 'Year', value: p.year }]} />
              <p className="cs-more"><a className="cs-repo" href={p.href} target="_blank" rel="noreferrer">View the code on GitHub</a></p>
              <button type="button" className="cs-next" onClick={() => { setOpenId(next.id); sheet.current?.scrollTo({ top: 0 }); }}>
                Next project: {next.title}
              </button>
            </div>
            {projectShot[p.id]
              ? <div className="cs-img is-shot"><img src={img(projectShot[p.id])} alt={`${p.title}, screenshot`} /></div>
              : <div className="cs-img"><Photo name={projectPhoto[p.id]} alt={`${p.title}, placeholder image`} /></div>}
          </div>
        </div>
      )}
    </>
  );
  return { onClickCapture, overlay };
}
