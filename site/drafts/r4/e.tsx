import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { SpecTable, Slash, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, projects } from '../data';
import { TravelIndex } from '../r3/TravelIndex';
import { useTravel } from '../r3/travel';
import { CreditRule, Glow, Grain, Light, Photo, PosterThumb, Sparkles } from '../mood/kit';
import { MoodLower } from '../mood/MoodLower';
import { useParallax } from '../mood/useParallax';
import '../r3/e.css';
import '../mood/fonts';
import '../mood/mood.css';
import './aura.css';
import './e.css';

// 4E. Angel (aura, pure black and white; interaction from 3E): a marble angel with a lance rising
// from cloud inside a pillar of light, a halo above her, your name in a wide Didone behind. Click the
// slash and it floods the screen to open the case study. Photographs: angel (Tudor Olteanu), light
// beam (Iswanto Arif), sun halo (Chris Weiher), clouds (Bing Hui Yau), feather (Unsplash).
const reduced = () => document.documentElement.dataset.motion === 'off';
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

function Draft4E() {
  useParallax();
  const t = useTravel(featured.id);
  const flood = useRef<HTMLDivElement | null>(null);
  const sheet = useRef<HTMLDivElement | null>(null);
  const origin = useRef<HTMLAnchorElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [sheetOn, setSheetOn] = useState(false);

  const at = (r: DOMRect) => ({ left: `${r.left - 24}px`, top: `${r.top}px`, width: `${r.width + 48}px`, height: `${r.height}px`, transform: 'skewX(-12deg)' });
  const full = { left: '0px', top: '0px', width: '100vw', height: '100vh', transform: 'skewX(0deg)' };

  const open = (e: MouseEvent) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a.r2-slash, a.tr-row');
    if (!link || openId) return;
    e.preventDefault();
    origin.current = link;
    setOpenId(link.dataset.id ?? featured.id);
    document.body.style.overflow = 'hidden';
    const el = flood.current!;
    el.hidden = false;
    if (reduced()) { Object.assign(el.style, full); setSheetOn(true); return; }
    el.animate([at(link.getBoundingClientRect()), full], { duration: 460, easing: EASE, fill: 'forwards' }).finished.then(() => setSheetOn(true));
  };
  const close = () => {
    const el = flood.current!;
    setSheetOn(false);
    const done = () => { el.hidden = true; el.getAnimations().forEach((a) => a.cancel()); setOpenId(null); document.body.style.overflow = ''; origin.current?.focus(); };
    if (reduced() || !origin.current) { done(); return; }
    el.animate([full, at(origin.current.getBoundingClientRect())], { duration: 380, easing: EASE, fill: 'forwards' }).finished.then(done);
  };
  useEffect(() => {
    if (!sheetOn) return;
    sheet.current?.querySelector<HTMLElement>('.te-close')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const p = openId ? projects.find((x) => x.id === openId)! : null;
  const n = openId ? cases[openId] : null;
  const note = cases[featured.id];

  return (
    <ThemeRoot as="main" className="mood tr te a4e">
      <Grain />
      <div onClickCapture={open}>
        <section className="ah a4e-hero" ref={t.heroRef} id="top">
          <Light name="aura/cave-light" className="a4e-pillar" data-speed={0.1} />
          <Light name="aura/sun-halo" className="a4e-sunhalo" data-depth={-10} />
          <div className="a4e-clouds" data-speed={0.05}><Photo name="aura/clouds-storm" eager /></div>
          <div className="ah-vignette" />
          <div className="ah-frame" />
          <header className="ah-top">
            <span>Your Name</span>
            <span className="a4e-top-mid"><Sparkles n={3} size={9} /> Selected works <Sparkles n={3} size={9} /></span>
            <span>Vol. 2026</span>
          </header>

          <h1 className="m-didone a4e-name" data-speed={0.26}>Your Name</h1>
          <div className="a-halo a4e-halo" data-speed={-0.1} aria-hidden="true" />
          <Glow name="aura/cut-angel-sword" className="ah-fig a4e-fig" data-speed={-0.1} alt="A marble angel holding a lance" eager />
          <Light name="aura/feather" className="a4e-feather" data-speed={-0.3} />

          <p className="ah-note a4e-col a4e-col--l">Every project begins the same way: a brief, a deadline and too many ideas. I cut until one is left, the idea that has to survive, and draw it until it can hold a wall or a screen on its own.</p>
          <p className="ah-note a4e-col a4e-col--r">Then I build it. Posters go to print, identities go to packaging, and interfaces go to code I write myself, so the thing that ships is the thing that was drawn.</p>
          <p className="ah-vert a4e-vert">I’ll be there when your wings break</p>

          <Slash as="a" href={featured.href} className={`r2-slash ah-slash a4e-slash${t.heroSlashOn ? '' : ' is-gone'}`}>
            <span className="ah-slash-num">{featured.number}</span>
            <span className="ah-slash-title">{featured.title}</span>
            <span className="ah-slash-meta">{note.result}. Open the case study</span>
          </Slash>
          <div className="ah-rule"><CreditRule items={['Your Name', 'Angel', '2026']} /></div>
        </section>

        <MoodLower index={<TravelIndex projects={projects} active={t.active} onHover={t.setHover} />} />

        <div className="te-flood" ref={flood} hidden aria-hidden="true" />
        {p && n && (
          <div className={`pf mood te-sheet m4e-case${sheetOn ? ' is-on' : ''}`} ref={sheet} role="dialog" aria-modal="true" aria-labelledby="m4e-case-title">
            <div className="te-bar">
              <button type="button" className="te-close" onClick={close}>Back to all work</button>
              <span className="pf-muted">{p.discipline}, {p.year}</span>
            </div>
            <div className="te-body">
              <div>
                <span className="numeral">{p.number}</span>
                <h2 id="m4e-case-title" className="m-cond m4e-case-title">{p.title}</h2>
                <p className="te-lede m-didone">{n.summary}</p>
                <SpecTable items={[{ label: 'Role', value: n.role }, { label: 'Result', value: n.result }, { label: 'Year', value: p.year }]} />
                <p className="te-more">The full case study (problem, process, outcome) goes here.</p>
              </div>
              <div className="m4e-case-img"><PosterThumb id={p.id} title={p.title} number={p.number} /></div>
            </div>
          </div>
        )}
      </div>
    </ThemeRoot>
  );
}

mount(Draft4E);
