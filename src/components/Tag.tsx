import type { ReactNode } from 'react';
import { cx } from './cx';

export interface TagProps {
  /** `outline` for facts, `pill` for skills and topics, `solid` for one type marker per view. */
  variant?: 'outline' | 'pill' | 'solid';
  className?: string;
  children?: ReactNode;
}

/** A one-to-three-word uppercase label in a hairline box. */
export function Tag({ variant = 'outline', className, children }: TagProps) {
  return (
    <span className={cx('pf-tag', variant === 'pill' && 'pf-tag--pill', variant === 'solid' && 'pf-tag--solid', className)}>
      {children}
    </span>
  );
}

export interface TagListProps {
  /** Tag labels; all share one variant. */
  tags: string[];
  variant?: TagProps['variant'];
  className?: string;
}

/** A wrapping row of tags. */
export function TagList({ tags, variant = 'pill', className }: TagListProps) {
  return (
    <ul className={cx('pf-tags', className)}>
      {tags.map((t) => (
        <li key={t}>
          <Tag variant={variant}>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}

export interface SpecItem {
  label: string;
  value: ReactNode;
}

export interface SpecTableProps {
  items: SpecItem[];
  /** Labels above values (narrow columns, print) instead of beside them. */
  stacked?: boolean;
  className?: string;
}

/** Label:value facts. Keep the same labels across projects (ROLE, TEAM, STACK, RESULT, YEAR). */
export function SpecTable({ items, stacked, className }: SpecTableProps) {
  return (
    <dl className={cx('pf-spec', stacked && 'pf-spec--stacked', className)}>
      {items.map((it) => (
        <div key={it.label} style={{ display: 'contents' }}>
          <dt>{it.label}</dt>
          <dd>{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
