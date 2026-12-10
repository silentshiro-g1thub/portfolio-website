import type { CSSProperties, ElementType, ReactNode } from 'react';
import { cx } from './cx';

export interface DisplayProps {
  /** `hero` 200px, `xl` 120px, `l` 64px (smaller on narrow screens). Uppercase, Big Shoulders Display. */
  size?: 'hero' | 'xl' | 'l';
  /** Heading element. Default `h1`. */
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** The one display word of a view: a name, a project, a result. */
export function Display({ size = 'xl', as: Tag = 'h1', className, style, children }: DisplayProps) {
  return (
    <Tag className={cx('pf-display', `pf-display--${size}`, className)} style={style}>
      {children}
    </Tag>
  );
}

export interface MicroLabelProps {
  /** Use `text-muted` instead of `text`. */
  muted?: boolean;
  /** Element to render. Default `span`. */
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** 11px uppercase mono label for facts, meta rows, nav and captions. */
export function MicroLabel({ muted, as: Tag = 'span', className, style, children }: MicroLabelProps) {
  return (
    <Tag className={cx('micro-label', muted && 'pf-muted', className)} style={style}>
      {children}
    </Tag>
  );
}
