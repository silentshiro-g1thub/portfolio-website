import type { CSSProperties } from 'react';
import { cx } from './cx';

export interface GhostWordProps {
  /** One word, set huge behind everything. */
  children: string;
  /** Outline in `line` instead of a `ghost` fill. */
  outline?: boolean;
  className?: string;
  /** Position and font-size. The parent must be `position: relative`. */
  style?: CSSProperties;
}

/** The giant background word at `layer-ghost`. Decorative: hidden from assistive tech. */
export function GhostWord({ children, outline, className, style }: GhostWordProps) {
  return (
    <p aria-hidden="true" className={cx('pf-ghost', outline && 'pf-ghost--outline', className)} style={style}>
      {children}
    </p>
  );
}

export interface HaloProps {
  className?: string;
  /** Position and width (it stays a circle). The parent must be `position: relative`. */
  style?: CSSProperties;
}

/** One `block` disc behind the subject, at `layer-panel`. Once per view. */
export function Halo({ className, style }: HaloProps) {
  return <div aria-hidden="true" className={cx('pf-halo', className)} style={style} />;
}

export interface GridTextureProps {
  className?: string;
  style?: CSSProperties;
}

/** 48px graph-grid texture in `ghost` hairlines. One texture per view; never behind reading text. */
export function GridTexture({ className, style }: GridTextureProps) {
  return <div aria-hidden="true" className={cx('pf-grid-tex', className)} style={style} />;
}
