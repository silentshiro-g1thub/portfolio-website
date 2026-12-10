import type { ReactNode } from 'react';
import { SpecTable } from '../../../src';
import { email, github, owner, resume } from '../data';
import { CreditRule, Sparkles } from './kit';

export interface MoodLowerProps {
  index: ReactNode;
  workClassName?: string;
  /** Extra class on the closing statement (a stop on the slash's route in some drafts). */
  statementClassName?: string;
  mailClassName?: string;
}

/** The lower page in the poster mood: the work, a statement with lore-style columns, contact, credits. */
export function MoodLower({ index, workClassName, statementClassName, mailClassName }: MoodLowerProps) {
  return (
    <>
      <section className={`m-work ${workClassName ?? ''}`} id="work">{index}</section>

      <section className="m-about" id="about" aria-labelledby="m-about-h">
        <Sparkles className="m-about-spark" n={3} size={14} />
        <h2 id="m-about-h" className={`m-statement ${statementClassName ?? ''}`}>Every project has one thing worth fighting for.</h2>
        <div className="m-cols">
          <p>I’m an AI-native engineer in the Philippines. I build across the stack: offline-first apps for Windows and Android, a PostgreSQL system that refuses a double booking, and a multiplayer game in Godot.</p>
          <p>Each one starts with the thing that has to hold: a booking that can’t be taken twice, a reading that can’t be lost, a lobby you can join with six characters. Everything else is built around it.</p>
        </div>
        <SpecTable
          className="m-spec"
          items={[
            { label: 'Based', value: 'Philippines' },
            { label: 'Now', value: 'AI-native engineer' },
            { label: 'GitHub', value: <a href={github} target="_blank" rel="noreferrer">@silentshiro-g1thub</a> },
            { label: 'Studying', value: 'BS Computer Science, Quezon City University' },
            { label: 'Résumé', value: <a href={resume} target="_blank" rel="noreferrer">PDF, 1 page</a> },
          ]}
        />
      </section>

      <section className="m-contact" id="contact" aria-labelledby="m-contact-h">
        <h2 id="m-contact-h" className="m-contact-q">Have a project in mind?</h2>
        <a className={`m-mail ${mailClassName ?? ''}`} href={`mailto:${email}`}>{email}</a>
        <p className="m-contact-alt">Or see the code on <a href={github} target="_blank" rel="noreferrer">GitHub</a>.</p>
      </section>

      <footer className="m-foot">
        <CreditRule items={['Design by', owner, '10/12/26']} />
      </footer>
    </>
  );
}
