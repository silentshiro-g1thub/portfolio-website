import { useEffect, useState } from 'react';
import { GridTexture, Halo, SpecTable, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, nav, profile, projects } from '../data';
import { Subject } from '../Subjects';
import './a.css';

// Draft A: the project list is the hero. The slash marks the row you point at, and the stage on the
// right shows that project.
function DraftA() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => a ?? projects[0].id), 250);
    return () => clearTimeout(t);
  }, []);
  const shown = projects.find((p) => p.id === (active ?? projects[0].id))!;
  const note = cases[shown.id];

  return (
    <ThemeRoot as="main" className="dA">
      <header className="dA-top">
        <h1 className="dA-name">Your Name</h1>
        <nav className="dA-nav" aria-label="Main">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
      </header>

      <section className="dA-hero" id="work">
        <div className="dA-list">
          <p className="dA-intro">{profile.intro}</p>
          <ul className="dA-rows">
            {projects.map((p) => (
              <li key={p.id}>
                <a
                  className={`pf-row dA-row${active === p.id ? ' is-active' : ''}`}
                  href={p.href}
                  onMouseEnter={() => setActive(p.id)}
                  onFocus={() => setActive(p.id)}
                >
                  <span className="pf-row__num">{p.number}</span>
                  <span className="pf-row__title">{p.title}</span>
                  <span className="pf-row__meta micro-label pf-muted">{p.discipline}<br />{p.year}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className="dA-stage" aria-live="polite">
          <GridTexture className="dA-tex" />
          <Halo className="dA-halo" />
          <div className="dA-subject" key={shown.id}>
            <Subject kind={note.kind} label={shown.title} />
          </div>
          <div className="dA-facts">
            <p className="dA-summary">{note.summary}</p>
            <SpecTable items={[{ label: 'Role', value: note.role }, { label: 'Result', value: note.result }]} />
          </div>
        </aside>
      </section>

      <footer className="dA-foot" id="about">
        <p>Based in your city. Working as a senior product designer, open to freelance from January.</p>
        <a href="mailto:kennzxtian@gmail.com">kennzxtian@gmail.com</a>
      </footer>
    </ThemeRoot>
  );
}

mount(DraftA);
