import type { ReactNode } from 'react';
import { Halo, Slash } from '../../../src';
import { cases, featured, nav, profile } from '../data';
import { Subject } from '../Subjects';
import './stage.css';

export interface NameStageProps {
  /** Modifier class for the draft's own styles. */
  className?: string;
  /** The h1 contents. Default: "Your" and "Name" on two lines. */
  name?: ReactNode;
  /** Extra class on the slash, e.g. to retract it. */
  slashClassName?: string;
  /** Layout of the slash's text. */
  slashLayout?: 'left' | 'split';
  heroRef?: (el: HTMLElement | null) => void;
  /** Id for the hero section. */
  id?: string;
  /** Play the shared load animation on the slash. Default true. */
  enter?: boolean;
}

/** Round 2's shared hero: the name as the stage, the subject in front, one slash between them. */
export function NameStage({ className, name, slashClassName, slashLayout = 'left', heroRef, enter = true, id }: NameStageProps) {
  const note = cases[featured.id];
  return (
    <section className={`r2-hero ${className ?? ''}`} ref={heroRef} id={id}>
      <header className="r2-top">
        <span>Design and front-end</span>
        <nav className="r2-nav" aria-label="Main">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
      </header>

      <h1 className="r2-name">{name ?? <>Your<br />Name</>}</h1>

      <div className="r2-stage">
        <Halo className="r2-halo" />
        <Slash as="a" href={featured.href} className={`r2-slash r2-slash--${slashLayout} ${enter ? 'draft-enter' : ''} ${slashClassName ?? ''}`}>
          <span className="r2-slash-num">{featured.number}</span>
          <span className="r2-slash-title">{featured.title}</span>
          <span className="r2-slash-result">{note.result}</span>
          <span className="r2-slash-link">Read the case study</span>
        </Slash>
        <div className="r2-subject"><Subject kind={note.kind} label={featured.title} /></div>
      </div>

      <div className="r2-bottom">
        <p className="r2-intro">{profile.intro}</p>
        <p className="r2-avail">Open to freelance and full-time work from January 2027.</p>
      </div>
    </section>
  );
}
