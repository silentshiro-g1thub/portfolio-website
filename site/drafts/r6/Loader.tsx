import { Fragment, useEffect, useRef, useState } from 'react';
import { img } from '../mood/kit';
import './loader.css';

export type LoaderVariant = 'sunrise' | 'slash' | 'halo' | 'feather' | 'name';

const motionOff = () => document.documentElement.dataset.motion === 'off';

/**
 * Real progress: preloads and decodes the given images. Resolves `done` once all are ready, but
 * never before `minMs` (so the transition is seen, not flashed) and never after `maxMs`.
 */
export function usePreload(srcs: string[], minMs: number, maxMs: number) {
  const target = useRef(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    let cancelled = false, loaded = 0;
    const t0 = performance.now();
    const finish = () => {
      const wait = Math.max(0, minMs - (performance.now() - t0));
      setTimeout(() => { if (!cancelled) setDone(true); }, wait);
    };
    for (const src of srcs) {
      const im = new Image();
      im.decoding = 'async';
      im.src = src;
      im.decode().catch(() => undefined).then(() => {
        if (cancelled) return;
        loaded += 1;
        target.current = loaded / srcs.length;
        if (loaded === srcs.length) finish();
      });
    }
    const cap = setTimeout(() => { if (!cancelled) { target.current = 1; setDone(true); } }, maxMs);
    return () => { cancelled = true; clearTimeout(cap); };
  }, []);
  return { target, done };
}

export interface LoaderProps {
  variant: LoaderVariant;
  /** Photo names (as for Photo) the hero needs before it can be shown. */
  images: string[];
  /** Called when the exit starts, so the hero can play its entrance underneath. */
  onReveal: () => void;
  /** For the "name" variant: the words, set exactly where the hero sets them. */
  name?: string;
}

/**
 * The loading transition. One rAF loop eases the shown progress toward the real progress using
 * delta time (same speed at 60, 120 or 144 Hz) and writes it straight to the DOM as --lp and the
 * counter text, so React does not re-render per frame. Exit animates transform and opacity only.
 */
export function Loader({ variant, images, onReveal, name = 'Your Name' }: LoaderProps) {
  const off = motionOff();
  const { target, done } = usePreload(images.map(img), off ? 200 : 1700, 7000);
  const root = useRef<HTMLDivElement | null>(null);
  const counter = useRef<HTMLSpanElement | null>(null);
  const [phase, setPhase] = useState<'loading' | 'out' | 'gone'>('loading');
  const doneRef = useRef(done);
  doneRef.current = done;

  // Lock scrolling while the loader covers the page; release it the moment the exit starts.
  useEffect(() => {
    if (phase !== 'loading') return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    document.querySelector('main')?.setAttribute('aria-busy', 'true');
    return () => { html.style.overflow = ''; document.querySelector('main')?.removeAttribute('aria-busy'); };
  }, [phase]);

  // The counter loop.
  useEffect(() => {
    if (phase !== 'loading') return;
    let raf = 0, last = performance.now(), shown = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      // Ease toward the real progress, but cap the speed so the count is always readable.
      const goal = doneRef.current ? 1 : Math.min(target.current, 0.96);
      shown += Math.min((goal - shown) * (1 - Math.exp(-dt * 6)), dt * 0.9);
      if (doneRef.current && goal - shown < 0.004) shown = 1;
      root.current?.style.setProperty('--lp', shown.toFixed(4));
      if (counter.current) counter.current.textContent = String(Math.round(shown * 100)).padStart(3, '0');
      if (shown >= 1) { setPhase('out'); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, target]);

  // Safety: never leave the page covered. If the tab is hidden (animation frames are paused) or the
  // counter stalls, finish without the animation.
  useEffect(() => {
    if (!done || phase !== 'loading') return;
    if (document.hidden) { setPhase('out'); return; }
    const stall = setTimeout(() => setPhase((p) => (p === 'loading' ? 'out' : p)), 2500);
    const onVis = () => { if (document.hidden) setPhase((p) => (p === 'loading' ? 'out' : p)); };
    document.addEventListener('visibilitychange', onVis);
    return () => { clearTimeout(stall); document.removeEventListener('visibilitychange', onVis); };
  }, [done, phase]);

  // Exit, then remove.
  useEffect(() => {
    if (phase !== 'out') return;
    onReveal();
    const t = setTimeout(() => setPhase('gone'), off ? 250 : 1300);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'gone') return null;
  const letters = [...name];

  return (
    <div ref={root} className={`ld ld--${variant} ${phase === 'out' ? 'is-out' : ''}`} role="status" aria-live="polite">
      <span className="draft-sr">{phase === 'out' ? 'Loaded' : 'Loading'}</span>

      {variant === 'sunrise' && (
        <>
          <div className="ld-glow"><img src={img('aura/gold-light')} alt="" /></div>
          <div className="ld-center">
            <span className="ld-count" ref={counter}>000</span>
            <span className="ld-line"><span /></span>
            <span className="ld-cap">Rising toward the light</span>
          </div>
        </>
      )}

      {variant === 'slash' && (
        <>
          <div className="ld-band" />
          <div className="ld-center">
            <span className="ld-count" ref={counter}>000</span>
            <span className="ld-cap">Your Name · Portfolio 2026</span>
          </div>
        </>
      )}

      {variant === 'halo' && (
        <>
          <div className="ld-halo"><img src={img('aura/sun-halo')} alt="" /></div>
          <div className="ld-center">
            <span className="ld-word">{name}</span>
            <span className="ld-count ld-count--sm" ref={counter}>000</span>
          </div>
        </>
      )}

      {variant === 'feather' && (
        <>
          <div className="ld-half ld-half--l" />
          <div className="ld-half ld-half--r" />
          <div className="ld-feather"><img src={img('aura/feather')} alt="" /></div>
          <div className="ld-corner">
            <span className="ld-cap">Your Name</span>
            <span className="ld-count ld-count--sm" ref={counter}>000</span>
          </div>
        </>
      )}

      {variant === 'name' && (
        <>
          <h2 className="ld-name m-didone" aria-hidden="true">
            {name.split(' ').map((word, w, words) => {
              // Each word stays whole, so lines only break between words; --i counts across the name.
              const start = words.slice(0, w).join(' ').length + (w ? 1 : 0);
              return (
                <Fragment key={w}>
                <span className="ld-word-run">
                  {[...word].map((ch, j) => (
                    <span key={j} className="ld-l" style={{ ['--i' as string]: start + j, ['--n' as string]: letters.length }}>
                      <span>{ch}</span>
                    </span>
                  ))}
                </span>
                {w < words.length - 1 ? ' ' : null}
                </Fragment>
              );
            })}
          </h2>
          <div className="ld-foot">
            <span className="ld-line"><span /></span>
            <span className="ld-count ld-count--sm" ref={counter}>000</span>
          </div>
        </>
      )}
    </div>
  );
}
