import type { CSSProperties } from 'react';
import { cx } from './cx';

export interface SnapshotCardProps {
  /** Image URL. Shown in grayscale. Without it, a teal halftone placeholder fills the frame. */
  src?: string;
  alt?: string;
  /** Numbered caption on the frame: "02 · Motion study". */
  caption: string;
  /** Tilt direction; alternate between cards. */
  tilt?: 'right' | 'left';
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
}

/** A secondary image in a paper frame, tilted by `scrap-tilt`. Three per view at most; never the hero subject. */
export function SnapshotCard({ src, alt = '', caption, tilt = 'right', width = 160, height = 120, className, style }: SnapshotCardProps) {
  return (
    <figure className={cx('pf-snap', tilt === 'left' && 'pf-snap--left', className)} style={style}>
      {src ? (
        <img className="pf-snap__img" src={src} alt={alt} width={width} height={height} />
      ) : (
        <span className="pf-duo" role="img" aria-label={alt || 'Image placeholder'} style={{ width, height }} />
      )}
      <figcaption className="micro-label">{caption}</figcaption>
    </figure>
  );
}
