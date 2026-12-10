import type { CSSProperties, ElementType, ReactNode } from 'react';
import { cx } from './cx';

export type Theme = 'field' | 'paper';

export interface ThemeRootProps {
  /** `field` is the dark teal stage (website); `paper` is the light theme (print, résumé). */
  theme?: Theme;
  /** Element to render. Default `div`. */
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * Sets the theme and paints the stage. Wrap every page or print sheet in one:
 * without it, components render with the field tokens but no ground colour or font.
 */
export function ThemeRoot({ theme = 'field', as: Tag = 'div', className, style, children }: ThemeRootProps) {
  return (
    <Tag data-theme={theme} className={cx('pf', className)} style={style}>
      {children}
    </Tag>
  );
}
