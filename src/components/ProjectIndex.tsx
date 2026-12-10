import { cx } from './cx';

export interface ProjectIndexItem {
  id: string;
  /** Zero-padded, and the same everywhere the project appears: "01". */
  number: string;
  title: string;
  discipline: string;
  year: string;
  href: string;
}

export interface ProjectIndexProps {
  projects: ProjectIndexItem[];
  /** The project whose page is open; its row keeps the slash. */
  currentId?: string;
  /** Label above the list. Default "Selected work". */
  label?: string;
  className?: string;
}

/**
 * The project list. Hovering or focusing a row slides the slash in behind it, so a page that
 * shows the index uses no other slash.
 */
export function ProjectIndex({ projects, currentId, label = 'Selected work', className }: ProjectIndexProps) {
  return (
    <nav className={cx('pf-index', className)} aria-label={label}>
      <div className="pf-index__head micro-label pf-muted">
        <span>{label}</span>
        <span>{String(projects.length).padStart(2, '0')} projects</span>
      </div>
      <ul className="pf-index__list">
        {projects.map((p) => (
          <li key={p.id}>
            <a className="pf-row" href={p.href} aria-current={p.id === currentId ? 'page' : undefined}>
              <span className="pf-row__num">{p.number}</span>
              <span className="pf-row__title">{p.title}</span>
              <span className="pf-row__meta micro-label pf-muted">
                {p.discipline}
                <br />
                {p.year}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
