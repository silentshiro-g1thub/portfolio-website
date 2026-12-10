import { email } from '../data';
import type { ReactNode } from 'react';
import { ProjectIndex, SpecTable } from '../../../src';
import { projects } from '../data';
import './lower.css';

export interface LowerProps {
  /** Replaces the default project list. */
  index?: ReactNode;
  /** Extra class on the work section. */
  workClassName?: string;
  /** A line shown above the about text. */
  aboutLead?: ReactNode;
  /** Extra class on the email link. */
  mailClassName?: string;
}

/** The shared lower page from round 2 on: the work, about and contact. */
export function Lower({ index, workClassName, aboutLead, mailClassName }: LowerProps) {
  return (
    <>
      <section className={`r2-work ${workClassName ?? ''}`} id="work">
        {index ?? <ProjectIndex projects={projects} label="All work" />}
      </section>

      <section className="r2-about" id="about" aria-labelledby="r2-about-h">
        <h2 id="r2-about-h" className="r2-h2">About</h2>
        <div className="r2-about-text">
          {aboutLead}
          <p>I’m a product designer who writes the front-end too, so what I draw is what ships. For six years I’ve worked on checkouts, note-taking apps and design systems, plus the odd bakery.</p>
          <p>I like problems with one clear point, and I spend most of a project finding it.</p>
        </div>
        <SpecTable
          className="r2-about-spec"
          items={[
            { label: 'Based', value: 'Your city' },
            { label: 'Now', value: 'Senior product designer' },
            { label: 'Tools', value: 'Figma, React, Rive' },
            { label: 'Résumé', value: <a href={`mailto:${email}?subject=R%C3%A9sum%C3%A9%20request`}>On request</a> },
          ]}
        />
      </section>

      <section className="r2-contact" id="contact" aria-labelledby="r2-contact-h">
        <h2 id="r2-contact-h" className="r2-h2">Have a project in mind?</h2>
        <a className={`r2-mail ${mailClassName ?? ''}`} href={`mailto:${email}`}>{email}</a>
      </section>

      <footer className="r2-foot">
        <span>© 2026 Your Name</span>
        <span>Built with the Stage and Slash system</span>
      </footer>
    </>
  );
}
