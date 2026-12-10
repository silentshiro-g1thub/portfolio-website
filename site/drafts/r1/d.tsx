import type { CSSProperties } from 'react';
import { GhostWord, Halo, Slash, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, nav, projects } from '../data';
import { Subject } from '../Subjects';
import './d.css';

// Draft D: scale shock. The featured project's image is taller than the screen, your name is small,
// and annotations are pinned onto the work itself.
const notes = [
  { text: 'Five steps became one screen', x: '50%', y: '20%', to: '-150px' },
  { text: 'Built in React with the shop’s own components', x: '52%', y: '36%', to: '-180px' },
  { text: 'Tested with 14 repeat customers', x: '49%', y: '52%', to: '-130px' },
];

function DraftD() {
  const note = cases[featured.id];
  return (
    <ThemeRoot as="main" className="dD">
      <section className="dD-hero">
        <header className="dD-top">
          <div>
            <h1 className="dD-name">Your Name</h1>
            <p className="dD-role">Designs interfaces, then builds them.</p>
          </div>
          <nav className="dD-nav" aria-label="Main">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
        </header>

        <GhostWord className="dD-ghost">Checkout</GhostWord>
        <Halo className="dD-halo" />
        <div className="dD-subject"><Subject kind={note.kind} label={featured.title} /></div>

        <ul className="dD-notes" aria-label="About this project">
          {notes.map((n) => (
            <li key={n.text} className="dD-note" style={{ left: n.x, top: n.y, '--lead': n.to } as CSSProperties}>
              <span className="pf-tag">{n.text}</span>
            </li>
          ))}
        </ul>

        <Slash as="a" href={featured.href} className="dD-slash draft-enter">
          <span className="dD-slash-title">{featured.title}</span>
          <span className="dD-slash-meta">{note.result}. Read the case study</span>
        </Slash>
      </section>

      <section className="dD-more" id="work">
        <h2 className="dD-more-title">Five more projects</h2>
        <ul className="dD-grid">
          {projects.slice(1).map((p) => (
            <li key={p.id}>
              <a className="dD-tile" href={p.href}>
                <span className="dD-tile-img"><Halo className="dD-tile-halo" /><span className="dD-tile-subject"><Subject kind={cases[p.id].kind} label={p.title} /></span></span>
                <span className="numeral-s">{p.number}</span>
                <span className="dD-tile-title">{p.title}</span>
                <span className="dD-tile-meta">{p.discipline}, {p.year}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </ThemeRoot>
  );
}

mount(DraftD);
