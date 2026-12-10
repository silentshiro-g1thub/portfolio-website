import { useRef, useState } from 'react';
import { Slash, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, nav, projects } from '../data';
import { TravelIndex } from '../r3/TravelIndex';
import { CreditRule, Glow, Grain, Light, Photo, Sparkle } from '../mood/kit';
import { MoodLower } from '../mood/MoodLower';
import { useGlide } from '../mood/hooks';
import { useParallax } from '../mood/useParallax';
import '../r3/b.css';
import '../mood/fonts';
import '../mood/mood.css';
import './aura.css';
import './b.css';

// 4B. Divine (aura, icy blue; interaction from 3B): a winged Victory rising through a shaft of blue
// light, your name in a heavy Didone above her, feathers drifting past. The one band glides from
// the hero onto the list. Photographs: Victory (Ezgi Deliklitas), light beam (Iswanto Arif),
// storm clouds (Bing Hui Yau), feathers (Unsplash).
function Draft4B() {
  useParallax();
  const wrap = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<string | null>(null);
  const g = useGlide(wrap, band, featured.id, hover);
  const note = cases[featured.id];
  return (
    <ThemeRoot as="main" className="mood tr tb a4b">
      <Grain />
      <div className="tb-wrap" ref={wrap}>
        <div className="tb-band" ref={band} aria-hidden="true" />
        <section className="ah" id="top">
          <Light name="aura/cave-light" className="a4b-beam" data-speed={0.1} />
          <div className="a4b-clouds" data-speed={0.06}><Photo name="aura/clouds-storm" eager /></div>
          <div className="ah-vignette" />
          <header className="ah-top">
            <span>Your Name</span>
            <nav aria-label="Main">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
          </header>

          <h1 className="m-didone a4b-name" data-speed={0.28}>Your Name</h1>
          <p className="m-script a4b-script" data-speed={0.18} aria-hidden="true">divine energy</p>
          <Glow name="aura/cut-victory" className="ah-fig a4b-fig" data-speed={-0.1} alt="A bronze winged Victory holding a wreath" eager />
          <Light name="aura/feather" className="a4b-feather a4b-feather--1" data-speed={-0.32} />
          <Light name="aura/feather" className="a4b-feather a4b-feather--2" data-speed={-0.2} />

          <p className="ah-cap a4b-cap-l">Posters<br />Identities<br />Interfaces</p>
          <p className="ah-note a4b-note">I’ll be there when the brief breaks: I design the poster, set the type and build the page, and I cut until one idea is left standing.</p>
          <Sparkle className="a4b-spark" size={22} />

          <Slash as="a" href={featured.href} className={`r2-slash tb-hero-slash ah-slash a4b-slash${g.onHero ? ' is-on' : ''}`}>
            <span className="ah-slash-num">{featured.number}</span>
            <span className="ah-slash-title">{featured.title}</span>
            <span className="ah-slash-meta">{note.result}</span>
          </Slash>
          <div className="ah-rule"><CreditRule items={['Your Name', 'Divine', '2026']} /></div>
        </section>
        <MoodLower index={<TravelIndex projects={projects} active={g.arrived ? hover ?? featured.id : null} onHover={setHover} className="tb-index" />} />
      </div>
    </ThemeRoot>
  );
}

mount(Draft4B);
