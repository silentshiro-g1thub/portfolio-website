import { useEffect, useRef, useState } from 'react';
import { owner } from '../data';
import { img } from '../mood/kit';
import { usePreload } from '../r6/Loader';
import './dawn.css';

export interface DawnOptions {
  /** Where the counter sits: above the slash (6B), centred with a line (6A), or riding the edge. */
  counter: 'top' | 'center' | 'edge';
  /** The feather rides the slash's leading edge, or drifts down the screen (6D). */
  feather: 'edge' | 'drift';
  /** A wide band (6B) or a thin rule under the counter. */
  band: 'wide' | 'thin';
  /** swell-split: the slash fills the screen red, then the red splits open. swell-lift: it fills, then lifts.
   *  split: the cream splits open (6D). lift: the curtain lifts (6A). */
  exit: 'swell-split' | 'swell-lift' | 'split' | 'lift';
}

const motionOff = () => document.documentElement.dataset.motion === 'off';

/**
 * The combined loader (6A + 6B + 6D). Real progress from preloading the hero's images; one rAF
 * loop eases the shown value with delta time and writes --lp and the counter text directly.
 * Everything moves by transform or opacity. It always finishes: a hidden tab or a stalled counter
 * skips straight to the end, and once leaving it never catches a click.
 */
export function Dawn({ images, onReveal, opts }: { images: string[]; onReveal: () => void; opts: DawnOptions }) {
  const off = motionOff();
  const { target, done } = usePreload(images.map(img), off ? 200 : 1800, 7000);
  const root = useRef<HTMLDivElement | null>(null);
  const counter = useRef<HTMLSpanElement | null>(null);
  const [phase, setPhase] = useState<'loading' | 'out' | 'gone'>('loading');
  const doneRef = useRef(done);
  doneRef.current = done;

  useEffect(() => {
    if (phase !== 'loading') return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    document.querySelector('main')?.setAttribute('aria-busy', 'true');
    return () => { html.style.overflow = ''; document.querySelector('main')?.removeAttribute('aria-busy'); };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'loading') return;
    let raf = 0, last = performance.now(), shown = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const goal = doneRef.current ? 1 : Math.min(target.current, 0.96);
      shown += Math.min((goal - shown) * (1 - Math.exp(-dt * 6)), dt * 0.85);
      if (doneRef.current && goal - shown < 0.004) shown = 1;
      root.current?.style.setProperty('--lp', shown.toFixed(4));
      if (counter.current) counter.current.textContent = String(Math.round(shown * 100)).padStart(3, '0');
      if (shown >= 1) { setPhase('out'); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, target]);

  // Never leave the page covered.
  useEffect(() => {
    if (!done || phase !== 'loading') return;
    if (document.hidden) { setPhase('out'); return; }
    const stall = setTimeout(() => setPhase((p) => (p === 'loading' ? 'out' : p)), 2500);
    const onVis = () => { if (document.hidden) setPhase((p) => (p === 'loading' ? 'out' : p)); };
    document.addEventListener('visibilitychange', onVis);
    return () => { clearTimeout(stall); document.removeEventListener('visibilitychange', onVis); };
  }, [done, phase]);

  useEffect(() => {
    if (phase !== 'out') return;
    onReveal();
    const t = setTimeout(() => setPhase('gone'), off ? 250 : 1600);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'gone') return null;
  const swell = opts.exit.startsWith('swell');
  return (
    <div
      ref={root}
      className={`dw dw--exit-${opts.exit} dw--band-${opts.band} dw--counter-${opts.counter} dw--feather-${opts.feather}${phase === 'out' ? ' is-out' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="draft-sr">{phase === 'out' ? 'Loaded' : 'Loading'}</span>
      <div className="dw-half dw-half--l" />
      <div className="dw-half dw-half--r" />
      {swell && <><div className="dw-red dw-red--l" /><div className="dw-red dw-red--r" /></>}
      <div className="dw-glow"><img src={img('aura/gold-light')} alt="" /></div>
      <div className="dw-band" />
      <div className="dw-feather"><img src={img('aura/feather')} alt="" /></div>
      <div className="dw-count-wrap">
        <span className="dw-count" ref={counter}>000</span>
        {opts.counter === 'center' && <span className="dw-line"><span /></span>}
        {opts.counter === 'center' && <span className="dw-cap">{owner} · Rising toward the light</span>}
      </div>
      {opts.counter !== 'center' && <span className="dw-cap dw-cap--foot">{owner} · Rising toward the light</span>}
    </div>
  );
}
