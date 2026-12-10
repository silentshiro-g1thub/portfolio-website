import { Slash, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, nav, projects } from '../data';
import { TravelIndex } from '../r3/TravelIndex';
import { useTravel } from '../r3/travel';
import { CreditRule, Glow, Grain, Light, Photo, Sparkles } from '../mood/kit';
import { MoodLower } from '../mood/MoodLower';
import { useParallax } from '../mood/useParallax';
import '../mood/fonts';
import '../mood/mood.css';
import './aura.css';
import './a.css';

// 4A. Fallen (aura, teal; interaction from 3A): a bronze angel with spread wings, blooming in a teal
// haze, in front of your name in towering capitals. The one slash travels to the list.
// Photographs: angel (Marek Studzinski), clouds and light (Leo Tang), dust, feathers (Unsplash).
function Draft4A() {
  useParallax();
  const t = useTravel(featured.id);
  const note = cases[featured.id];
  return (
    <ThemeRoot as="main" className="mood tr a4a">
      <Grain />
      <section className="ah" ref={t.heroRef} id="top">
        <div className="ah-bg" data-speed={0.12}><Photo name="aura/rays-teal" eager /></div>
        <Light name="aura/dust" className="a4a-dust" data-depth={-14} />
        <div className="ah-vignette" />
        <div className="ah-frame" />
        <header className="ah-top">
          <span>Your Name</span>
          <nav aria-label="Main">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        </header>

        <h1 className="m-cond a4a-name" data-speed={0.3}>Your Name</h1>
        <Glow name="aura/cut-angel-fog" className="ah-fig a4a-fig" data-speed={-0.08} alt="A bronze angel with spread wings" eager />
        <Light name="aura/feather" className="a4a-feather a4a-feather--1" data-speed={-0.3} />
        <Light name="aura/feather" className="a4a-feather a4a-feather--2" data-speed={-0.18} />

        <p className="ah-vert a4a-vert">Selected works · 2022 — 2026</p>
        <p className="m-didone a4a-sub">A destiny, or a design?</p>
        <p className="ah-note a4a-note">I design posters, identities and interfaces, and build the ones that live on screens. Every project is cut down to the one idea worth defending.</p>
        <Sparkles className="a4a-spark" n={3} size={12} />

        <Slash as="a" href={featured.href} className={`r2-slash ah-slash a4a-slash${t.heroSlashOn ? '' : ' is-gone'}`}>
          <span className="ah-slash-num">{featured.number}</span>
          <span className="ah-slash-title">{featured.title}</span>
          <span className="ah-slash-meta">{note.result}. Read the case study</span>
        </Slash>
        <div className="ah-rule"><CreditRule items={['Design by', 'Your Name', 'Vol. 2026']} /></div>
      </section>
      <MoodLower index={<TravelIndex projects={projects} active={t.active} onHover={t.setHover} />} />
    </ThemeRoot>
  );
}

mount(Draft4A);
