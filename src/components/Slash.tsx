import type { CSSProperties, ElementType, ReactNode } from 'react';
import { cx } from './cx';

export interface SlashProps {
  /** `band` fills behind the content and flips its text to `on-signal`; `thin` is a 6px bar under it (nav). */
  variant?: 'band' | 'thin';
  /** Element to render, e.g. `a` for a linked band. Default `div`. */
  as?: ElementType;
  href?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * The signature: one `signal` band skewed by `slash-skew`, overhanging its box by `slash-overhang`.
 * Use exactly one per view, for the single most important thing. Never for errors or paragraphs.
 */
export function Slash({ variant = 'band', as: Tag = 'div', className, style, children, ...rest }: SlashProps) {
  return (
    <Tag className={cx('pf-slash', variant === 'thin' && 'pf-slash--thin', className)} style={style} {...rest}>
      {children}
    </Tag>
  );
}
