import type { CSSProperties, ReactNode } from 'react';

/*
 * Round 4 mood kit. Imagery is photography only (site/public/img/r4 and /aura, sources in
 * each folder's CREDITS.md).
 * The vector pieces here are the references' graphic devices: sparkles, an orbit line, a globe,
 * a halo ring and credit rules, drawn the way a designer would set them over a photo.
 */

/** Photo path: a bare name is in /img/r4; 'aura/name' is in /img/aura. */
export const img = (name: string) => `/img/${name.includes('/') ? name : `r4/${name}`}.webp`;

/** Real screenshots of the projects (site/public/img/projects). These replace the stand-in photographs. */
export const projectShot: Record<string, string> = {
  crewsignal: 'projects/crewsignal',
  apruba: 'projects/apruba',
  portfolio: 'projects/portfolio',
};

/** Which photograph stands in for each project until real project images exist. */
export const projectPhoto: Record<string, string> = {
  crewsignal: 'aura/angel-dark-sky',
  apruba: 'aura/bust-apollo',
  oathbound: 'aura/knight-stone',
  portfolio: 'aura/angel-wings-close',
  'cpu-scheduler': 'aura/bust-david',
};

type Box = { className?: string; style?: CSSProperties; 'data-speed'?: number; 'data-depth'?: number };
const pass = (p: Box) => ({ className: p.className, style: p.style, 'data-speed': p['data-speed'], 'data-depth': p['data-depth'] });

/** A photograph. Decorative by default (empty alt); pass alt when it carries meaning. */
export function Photo({ name, alt = '', eager = false, ...p }: Box & { name: string; alt?: string; eager?: boolean }) {
  return <img {...pass(p)} src={img(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} />;
}

/** Printed-paper texture over the whole page (a crumpled-paper photograph, softly blended). */
export function Grain() {
  return <div className="m-grain" aria-hidden="true" />;
}

/** Four-point sparkle (the ✦ of the references). */
export function Sparkle({ size = 18, color = 'currentColor', ...p }: Box & { size?: number; color?: string }) {
  return (
    <svg {...pass(p)} width={size} height={size} viewBox="-10 -10 20 20" aria-hidden="true">
      <path d="M0-10C1-1 1-1 10 0 1 1 1 1 0 10-1 1-1 1-10 0-1-1-1-1 0-10Z" fill={color} />
    </svg>
  );
}

export function Sparkles({ n = 3, size = 16, ...p }: Box & { n?: number; size?: number }) {
  return <span {...pass(p)} aria-hidden="true">{Array.from({ length: n }, (_, i) => <Sparkle key={i} size={size} />)}</span>;
}

/** A thin tilted orbit with two sparkles on it. */
export function Orbit({ color = 'var(--m-blood)', ...p }: Box & { color?: string }) {
  return (
    <svg {...pass(p)} viewBox="0 0 600 300" aria-hidden="true">
      <ellipse cx="300" cy="150" rx="290" ry="120" fill="none" stroke={color} strokeWidth="1.5" transform="rotate(-14 300 150)" />
      <g transform="translate(118 64)"><path d="M0-12C1-1 1-1 12 0 1 1 1 1 0 12-1 1-1 1-12 0-1-1-1-1 0-12Z" fill={color} /></g>
      <g transform="translate(470 228)"><path d="M0-9C1-1 1-1 9 0 1 1 1 1 0 9-1 1-1 1-9 0-1-1-1-1 0-9Z" fill={color} /></g>
    </svg>
  );
}

/** Wireframe globe. */
export function Globe(p: Box) {
  return (
    <svg {...pass(p)} viewBox="-52 -52 104 104" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <circle r="50" />
      {[18, 34, 46].map((rx) => <ellipse key={rx} rx={rx} ry="50" />)}
      {[-30, 0, 30].map((y) => <ellipse key={y} cy={y} rx={Math.sqrt(2500 - y * y)} ry="6" />)}
    </svg>
  );
}

/** A thin gold halo ring in perspective. */
export function HaloRing(p: Box) {
  return (
    <svg {...pass(p)} viewBox="0 0 200 60" aria-hidden="true">
      <ellipse cx="100" cy="30" rx="94" ry="22" fill="none" stroke="var(--m-gold)" strokeWidth="3" opacity="0.9" />
    </svg>
  );
}

/** A credit line between hairlines. */
export function CreditRule({ items }: { items: ReactNode[] }) {
  return (
    <div className="m-credit">
      {items.map((it, i) => (
        <span key={i} className="m-credit-item">{i > 0 && <span className="m-credit-line" aria-hidden="true" />}{it}</span>
      ))}
    </div>
  );
}

/** A project shown as a small poster: its photograph, number and title. */
export function PosterThumb({ id, title, number }: { id: string; title: string; number: string }) {
  return (
    <div className="m-thumb" role="img" aria-label={`${title}, placeholder image`}>
      <Photo name={projectPhoto[id] ?? 'armor-black'} className="m-thumb-photo" />
      <span className="m-thumb-num">{number}</span>
      <span className="m-thumb-title">{title}</span>
    </div>
  );
}

/**
 * The aura treatment for a cut-out: the photo, plus a blurred, brightened copy screened over it so
 * the highlights bloom and a soft glow spills past the silhouette. Tint comes from --aura-tint.
 */
export function Glow({ name, alt = '', eager = false, ...p }: Box & { name: string; alt?: string; eager?: boolean }) {
  return (
    <div {...pass(p)} className={`a-glow ${p.className ?? ''}`}>
      <img className="a-glow-base" src={img(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} />
      <img className="a-glow-bloom" src={img(name)} alt="" aria-hidden="true" loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} />
    </div>
  );
}

/** A photograph screened over the page as light (rays, dust, a halo, feathers). */
export function Light({ name, ...p }: Box & { name: string }) {
  return (
    <div {...pass(p)} className={`a-light ${p.className ?? ''}`} aria-hidden="true">
      <img src={img(name)} alt="" loading="lazy" decoding="async" draggable={false} />
    </div>
  );
}
