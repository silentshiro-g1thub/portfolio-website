import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Halo, SpecTable, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, projects } from '../data';
import { Subject } from '../Subjects';
import { NameStage } from '../r2/NameStage';
import { Lower } from '../r2/Lower';
import { TravelIndex } from './TravelIndex';
import { useTravel } from './travel';
import './e.css';

// 3E. Opens the work: 2E's travelling slash, and clicking it expands the band to fill the screen
// and opens that case study. Closing folds the band back into the row it came from.
const reduced = () => document.documentElement.dataset.motion === 'off';
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

function Draft3E() {
  const t = useTravel(featured.id);
  const flood = useRef<HTMLDivElement | null>(null);
  const sheet = useRef<HTMLDivElement | null>(null);
  const origin = useRef<HTMLAnchorElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [sheetOn, setSheetOn] = useState(false);

  const rectFrames = (r: DOMRect) => ({
    left: `${r.left - 24}px`, top: `${r.top}px`, width: `${r.width + 48}px`, height: `${r.height}px`, transform: 'skewX(-12deg)',
  });
  const full = { left: '0px', top: '0px', width: '100vw', height: '100vh', transform: 'skewX(0deg)' };

  const open = (e: MouseEvent) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a.r2-slash, a.tr-row');
    if (!link || openId) return;
    e.preventDefault();
    origin.current = link;
    const id = link.dataset.id ?? featured.id;
    setOpenId(id);
    document.body.style.overflow = 'hidden';
    const el = flood.current!;
    el.hidden = false;
    if (reduced()) { Object.assign(el.style, full); setSheetOn(true); return; }
    el.animate([rectFrames(link.getBoundingClientRect()), full], { duration: 420, easing: EASE, fill: 'forwards' })
      .finished.then(() => setSheetOn(true));
  };

  const close = () => {
    const el = flood.current!;
    setSheetOn(false);
    const done = () => { el.hidden = true; el.getAnimations().forEach((a) => a.cancel()); setOpenId(null); document.body.style.overflow = ''; origin.current?.focus(); };
    const link = origin.current;
    if (reduced() || !link) { done(); return; }
    el.animate([full, rectFrames(link.getBoundingClientRect())], { duration: 360, easing: EASE, fill: 'forwards' }).finished.then(done);
  };

  useEffect(() => {
    if (!sheetOn) return;
    sheet.current?.querySelector<HTMLElement>('.te-close')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const p = openId ? projects.find((x) => x.id === openId)! : null;
  const note = openId ? cases[openId] : null;

  return (
    <ThemeRoot as="main" className="tr te">
      <div onClickCapture={open}>
      <NameStage heroRef={t.heroRef} enter={false} slashClassName={t.heroSlashOn ? '' : 'is-gone'} />
      <Lower index={<TravelIndex projects={projects} active={t.active} onHover={t.setHover} />} />

      <div className="te-flood" ref={flood} hidden aria-hidden="true" />
      {p && note && (
        <div className={`pf te-sheet${sheetOn ? ' is-on' : ''}`} data-theme="field" ref={sheet} role="dialog" aria-modal="true" aria-labelledby="te-title">
          <div className="te-bar">
            <button type="button" className="te-close" onClick={close}>Back to all work</button>
            <span className="pf-muted">{p.discipline}, {p.year}</span>
          </div>
          <div className="te-body">
            <div>
              <span className="numeral">{p.number}</span>
              <h2 id="te-title" className="pf-display pf-display--xl te-title">{p.title}</h2>
              <p className="te-lede">{note.summary}</p>
              <SpecTable items={[{ label: 'Role', value: note.role }, { label: 'Result', value: note.result }, { label: 'Year', value: p.year }]} />
              <p className="te-more">The full case study (problem, process, outcome) goes here.</p>
            </div>
            <div className="te-stage">
              <Halo className="te-halo" />
              <div className="te-subject"><Subject kind={note.kind} label={p.title} /></div>
            </div>
          </div>
        </div>
      )}
      </div>
    </ThemeRoot>
  );
}

mount(Draft3E);
