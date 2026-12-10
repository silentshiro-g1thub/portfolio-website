import { Display, Halo, Slash, TagList } from '../../../src';
import { mount } from '../mount';
import { cases, featured, nav, profile, projects } from '../data';
import { Subject } from '../Subjects';
import './e.css';

// Draft E: two grounds. You on the teal stage, the work on paper. The halo, the subject and the one
// slash straddle the seam, tying the halves together.
function DraftE() {
  const note = cases[featured.id];
  return (
    <main className="dE">
      <div className="dE-split">
        <section data-theme="field" className="pf dE-left">
          <span className="dE-mark">Your Name</span>
          <div className="dE-left-body">
            <Display size="xl">Your<br />Name</Display>
            <p className="dE-intro">{profile.intro}</p>
            <TagList tags={profile.tags} />
          </div>
          <a className="dE-mail" href="mailto:kennzxtian@gmail.com">kennzxtian@gmail.com</a>
        </section>

        <section data-theme="paper" className="pf dE-right" id="work" aria-labelledby="dE-work">
          <nav className="dE-nav" aria-label="Main">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <h2 id="dE-work" className="dE-work-title">Work, 2022 to 2026</h2>
          <ul className="dE-list">
            {projects.map((p) => (
              <li key={p.id}>
                <a className="dE-item" href={p.href}>
                  <span className="dE-item-num">{p.number}</span>
                  <span className="dE-item-title">{p.title}</span>
                  <span className="dE-item-meta">{p.discipline}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div data-theme="field" className="dE-seam" aria-hidden="false">
          <Halo className="dE-halo" />
          <Slash as="a" href={featured.href} className="dE-slash draft-enter">
            <span className="numeral">{featured.number}</span>
            <span>
              <span className="dE-slash-title">{featured.title}</span>
              <span className="dE-slash-meta">{note.result}</span>
            </span>
          </Slash>
          <div className="dE-subject"><Subject kind={note.kind} label={featured.title} /></div>
        </div>
      </div>
    </main>
  );
}

mount(DraftE);
