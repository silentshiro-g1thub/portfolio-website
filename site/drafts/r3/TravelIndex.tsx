import type { MouseEvent } from 'react';
import type { ProjectIndexItem } from '../../../src';
import './travel.css';

export interface TravelIndexProps {
  projects: ProjectIndexItem[];
  /** The row carrying the slash, or null for none. */
  active: string | null;
  onHover: (id: string | null) => void;
  /** Intercept a click on a row (e.g. to open the case study in place). */
  onOpen?: (id: string, e: MouseEvent<HTMLAnchorElement>) => void;
  /** Mark rows the slash rests on with `is-active`, and leave hover to the caller. */
  className?: string;
}

/** The project list for travelling-slash drafts: only the active row carries the slash. */
export function TravelIndex({ projects, active, onHover, onOpen, className }: TravelIndexProps) {
  return (
    <nav className={`pf-index tr-index ${className ?? ''}`} aria-label="All work">
      <div className="pf-index__head micro-label pf-muted">
        <span>All work</span>
        <span>{String(projects.length).padStart(2, '0')} projects</span>
      </div>
      <ul className="pf-index__list" onMouseLeave={() => onHover(null)}>
        {projects.map((p) => (
          <li key={p.id}>
            <a
              className={`pf-row tr-row${active === p.id ? ' is-active' : ''}`}
              href={p.href}
              data-id={p.id}
              onMouseEnter={() => onHover(p.id)}
              onFocus={() => onHover(p.id)}
              onClick={onOpen ? (e) => onOpen(p.id, e) : undefined}
            >
              <span className="pf-row__num">{p.number}</span>
              <span className="pf-row__title">{p.title}</span>
              <span className="pf-row__meta micro-label pf-muted">{p.discipline}<br />{p.year}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
