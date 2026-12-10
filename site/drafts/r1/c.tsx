import { Display, Slash, SnapshotCard, SpecTable, Tag, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, nav, profile, projects } from '../data';
import { Subject } from '../Subjects';
import './c.css';

// Draft C: a case file on paper. The light theme, built for reading: the featured project opens as a
// file you can skim in ten seconds, and the rest follow as spreads.
function DraftC() {
  const note = cases[featured.id];
  return (
    <ThemeRoot as="main" theme="paper" className="dC">
      <header className="dC-top">
        <span>Your Name</span>
        <nav className="dC-nav" aria-label="Main">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
      </header>

      <section className="dC-hero">
        <div className="dC-intro">
          <Display size="xl">Your<br />Name</Display>
          <p className="dC-lede">{profile.intro}</p>
          <SpecTable stacked items={[...profile.spec, { label: 'Email', value: <a href="mailto:kennzxtian@gmail.com">kennzxtian@gmail.com</a> }]} />
        </div>

        <article className="dC-file" aria-labelledby="dC-feature">
          <div className="dC-file-subject"><Subject kind={note.kind} label={featured.title} /></div>
          <div className="dC-file-head">
            <span className="numeral">{featured.number}</span>
            <div>
              <h2 id="dC-feature" className="pf-display pf-display--l">{featured.title}</h2>
              <div className="pf-tags dC-file-tags"><Tag>{featured.discipline}</Tag><Tag>{featured.year}</Tag></div>
            </div>
          </div>
          <p className="dC-file-summary">{note.summary}</p>
          <blockquote className="quote dC-quote">One screen instead of five.</blockquote>
          <Slash className="dC-result draft-enter">
            <span className="numeral">38%</span>
            <span className="dC-result-label">faster from basket to paid</span>
          </Slash>
          <SnapshotCard caption="The old flow" width={150} height={110} className="dC-snap dC-snap--1" />
          <SnapshotCard caption="Final screen" tilt="left" width={120} height={150} className="dC-snap dC-snap--2" />
          <a className="dC-file-link" href={featured.href}>Read the case study</a>
        </article>
      </section>

      <section className="dC-cases" id="work" aria-label="More work">
        {projects.slice(1).map((p) => {
          const n = cases[p.id];
          return (
            <article key={p.id} className="dC-case">
              <span className="numeral-s">{p.number}</span>
              <div>
                <h3 className="dC-case-title"><a href={p.href}>{p.title}</a></h3>
                <p className="dC-case-summary">{n.summary}</p>
              </div>
              <SpecTable stacked items={[{ label: 'Role', value: n.role }, { label: 'Result', value: n.result }, { label: 'Year', value: p.year }]} />
              <div className="dC-case-img"><Subject kind={n.kind} label={p.title} /></div>
            </article>
          );
        })}
      </section>
    </ThemeRoot>
  );
}

mount(DraftC);
