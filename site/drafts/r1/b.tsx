import { Halo, ProjectIndex, Slash, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, nav, profile, projects } from '../data';
import { Subject } from '../Subjects';
import './b.css';

// Draft B: your name is the stage. It runs edge to edge as an outline, the subject stands in front
// of it, and one full-width slash carries the featured project between the two.
function DraftB() {
  const note = cases[featured.id];
  return (
    <ThemeRoot as="main" className="dB">
      <section className="dB-hero">
        <header className="dB-top">
          <span>Design and front-end</span>
          <nav className="dB-nav" aria-label="Main">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
        </header>

        <h1 className="dB-name">Your<br />Name</h1>
        <Halo className="dB-halo" />

        <Slash as="a" href={featured.href} className="dB-slash draft-enter">
          <span className="dB-slash-num">{featured.number}</span>
          <span className="dB-slash-title">{featured.title}</span>
          <span className="dB-slash-result">{note.result}</span>
          <span className="dB-slash-link">Read the case study</span>
        </Slash>

        <div className="dB-subject"><Subject kind={note.kind} label={featured.title} /></div>

        <p className="dB-intro">{profile.intro}</p>
      </section>

      <section className="dB-work" id="work">
        <ProjectIndex projects={projects} label="All work" />
      </section>
    </ThemeRoot>
  );
}

mount(DraftB);
