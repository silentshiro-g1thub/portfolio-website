import type { ReactNode } from 'react';
import { cx } from './cx';
import { Display, MicroLabel } from './Type';
import { Slash } from './Slash';
import { SpecTable, Tag, TagList, type SpecItem } from './Tag';
import { SnapshotCard, type SnapshotCardProps } from './SnapshotCard';
import { GhostWord, GridTexture, Halo } from './Decor';

export interface NavItem {
  label: string;
  href: string;
  current?: boolean;
}

export interface FeaturedProject {
  /** Same number as in the project index: "01". */
  number: string;
  title: string;
  href: string;
  /** Default "Read case study →". */
  linkLabel?: string;
}

export interface HomeHeroProps {
  /** Your name, shown in `display-xl`. Use a line break for two lines: "Your\nName". */
  name: string;
  /** Top-left identity line: "Your Name — Design + front-end". */
  identity: string;
  /** Top-right status: "Available · Jan 2027". Hidden on narrow screens. */
  status?: string;
  nav: NavItem[];
  /** Micro-label above the name: "Portfolio · 2022—2026". */
  kicker: string;
  /** Two sentences, first person. */
  intro: string;
  /** Three skill tags. */
  tags: string[];
  /** Three facts: Based, Now, Open to. */
  spec: SpecItem[];
  /** The project on the slash. */
  featured: FeaturedProject;
  /** The cut-out hero image (a transparent PNG, render or illustration). It stands in front of the slash. */
  subject: ReactNode;
  /** Annotation tag pinned beside the subject. */
  subjectLabel?: string;
  /** Up to two secondary images. */
  snapshots?: SnapshotCardProps[];
  /** Background word. Default "Work". */
  ghostWord?: string;
  /** Bottom line: "↓ 06 projects". */
  footnote?: string;
  className?: string;
}

/**
 * The portfolio's first screen. Layers, back to front: grid texture and ghost word, halo and snapshot
 * cards, the slash carrying the featured project, the subject, then labels. It spends the view's one slash.
 */
export function HomeHero({
  name, identity, status, nav, kicker, intro, tags, spec, featured, subject, subjectLabel,
  snapshots = [], ghostWord = 'Work', footnote, className,
}: HomeHeroProps) {
  const lines = name.split('\n');
  return (
    <section className={cx('pf-hero', className)}>
      <header className="pf-hero__top micro-label">
        <span>{identity}</span>
        <nav className="pf-hero__nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={n.current ? 'page' : undefined} className={n.current ? undefined : 'pf-muted'}>
              {n.label}
            </a>
          ))}
        </nav>
        {status && <span className="pf-hero__status pf-muted">{status}</span>}
      </header>

      <div className="pf-hero__intro">
        <MicroLabel muted className="pf-hero__kicker">{kicker}</MicroLabel>
        <Display size="xl">
          {lines.map((l, i) => (
            <span key={i}>
              {l}
              {i < lines.length - 1 && <br />}
            </span>
          ))}
        </Display>
        <p className="body pf-hero__lede">{intro}</p>
        <TagList tags={tags} />
        <SpecTable items={spec} />
      </div>

      <div className="pf-hero__stage">
        <GridTexture />
        <GhostWord>{ghostWord}</GhostWord>
        <Halo />
        {snapshots.slice(0, 2).map((s, i) => (
          <SnapshotCard key={s.caption} tilt={i % 2 ? 'left' : 'right'} {...s} className={`pf-hero__snap pf-hero__snap--${i}`} />
        ))}
        <Slash as="a" href={featured.href} className="pf-hero__feature">
          <span className="numeral">{featured.number}</span>
          <span>
            <MicroLabel>Featured</MicroLabel>
            <br />
            <span className="pf-hero__feature-title">{featured.title}</span>
          </span>
          <MicroLabel className="pf-hero__feature-link">{featured.linkLabel ?? 'Read case study →'}</MicroLabel>
        </Slash>
        <div className="pf-hero__subject">{subject}</div>
        {subjectLabel && <Tag className="pf-hero__annotation">{subjectLabel}</Tag>}
      </div>

      {footnote && <MicroLabel muted className="pf-hero__foot">{footnote}</MicroLabel>}
    </section>
  );
}
