import { useState, type MouseEvent, type ReactNode } from 'react';
import { Slash, ThemeRoot } from '../../../src';
import { cases, featured, nav, owner, projects } from '../data';
import { TravelIndex } from '../r3/TravelIndex';
import { Grain } from '../mood/kit';
import { MoodLower } from '../mood/MoodLower';
import { useSection } from '../mood/hooks';
import { useParallax } from '../mood/useParallax';
import '../r3/c.css';
import '../mood/fonts';
import '../mood/mood.css';
import '../r4/aura.css';
import './gold.css';

export interface HeroKit {
  /** The hero's slash: it shows while the hero is the section in view (4C's route). */
  slash: (className: string, meta?: string) => ReactNode;
  /** The top bar with your name and the nav. */
  top: ReactNode;
}

/**
 * Round 5 page shell: 4C's behaviour (the slash stops once per section: hero, list, statement,
 * email) and the gold lower page. Each draft supplies only its hero.
 */
export interface WorkKit { active: string | null; onHover: (id: string | null) => void }

export function IcarusPage({ className, hero, onClickCapture, overlay, work }: {
  className: string;
  hero: (kit: HeroKit) => ReactNode;
  /** Intercept clicks on the slash and project rows (e.g. to open a case study). */
  onClickCapture?: (e: MouseEvent) => void;
  /** Fixed-position layers rendered above the page (e.g. the case-study sheet). */
  overlay?: ReactNode;
  /** Replace the project list (the default is the travelling-slash index). */
  work?: (kit: WorkKit) => ReactNode;
}) {
  useParallax();
  const section = useSection();
  const [hover, setHover] = useState<string | null>(null);
  const on = (s: string) => (section === s ? ' is-active' : '');
  const kit: HeroKit = {
    slash: (cls, meta) => (
      <Slash as="a" href={featured.href} className={`r2-slash ah-slash ${cls}${section === 'top' ? '' : ' is-gone'}`}>
        <span className="ah-slash-num">{featured.number}</span>
        <span className="ah-slash-title">{featured.title}</span>
        <span className="ah-slash-meta">{meta ?? cases[featured.id].result}</span>
      </Slash>
    ),
    top: (
      <header className="ah-top">
        <span>{owner}</span>
        <nav aria-label="Main">{nav.map((n) => <a key={n.href} href={n.href} {...(n.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{n.label}</a>)}</nav>
      </header>
    ),
  };
  return (
    <ThemeRoot as="main" className={`mood tr tc g5 ${className}`}>
      <Grain />
      <div onClickCapture={onClickCapture}>
      {hero(kit)}
      <MoodLower
        index={(work ?? ((k: WorkKit) => <TravelIndex projects={projects} active={k.active} onHover={k.onHover} />))({ active: section === 'work' ? hover ?? featured.id : null, onHover: setHover })}
        statementClassName={`tc-target${on('about')}`}
        mailClassName={`tc-target${on('contact')}`}
      />
      </div>
      {overlay}
    </ThemeRoot>
  );
}
