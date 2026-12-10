import { useState } from 'react';
import { Slash, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, nav, projects } from '../data';
import { TravelIndex } from '../r3/TravelIndex';
import { CreditRule, Glow, Grain, Light, Photo } from '../mood/kit';
import { MoodLower } from '../mood/MoodLower';
import { useSection } from '../mood/hooks';
import { useParallax } from '../mood/useParallax';
import '../r3/c.css';
import '../mood/fonts';
import '../mood/mood.css';
import './aura.css';
import './c.css';

// 4C. Icarus (aura, gold; interaction from 3C): a marble angel lit gold, rising into sunbeams, your
// name in a tall thin Didone behind her. The slash stops once in every section.
// Photographs: angel (Juan Muñoz), sunbeams (Pascal Debrunner), golden light (Liana S), dust (Unsplash).
function Draft4C() {
  useParallax();
  const section = useSection();
  const [hover, setHover] = useState<string | null>(null);
  const note = cases[featured.id];
  const on = (s: string) => (section === s ? ' is-active' : '');
  return (
    <ThemeRoot as="main" className="mood tr tc a4c">
      <Grain />
      <section className="ah" id="top">
        <div className="ah-bg" data-speed={0.12}><Photo name="aura/sun-rays" eager /></div>
        <Light name="aura/gold-light" className="a4c-gold" data-depth={-16} />
        <Light name="aura/dust" className="a4c-dust" data-speed={-0.2} />
        <div className="ah-vignette" />
        <div className="ah-frame" />
        <header className="ah-top">
          <span>Your Name</span>
          <nav aria-label="Main">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        </header>

        <h1 className="m-didone a4c-name" data-speed={0.3}>Your Name</h1>
        <Glow name="aura/cut-angel-marble" className="ah-fig a4c-fig" data-speed={-0.1} alt="A marble angel holding a scourge" eager />

        <p className="m-didone a4c-title-sm">The fall of the ordinary</p>
        <p className="ah-note a4c-note">Never regret the leap. Every project is a flight toward one bright idea: posters, identities and interfaces, drawn close to the sun and built to hold.</p>
        <p className="ah-vert a4c-vert">Selected works · Volume 2026</p>

        <Slash as="a" href={featured.href} className={`r2-slash ah-slash a4c-slash${section === 'top' ? '' : ' is-gone'}`}>
          <span className="ah-slash-num">{featured.number}</span>
          <span className="ah-slash-title">{featured.title}</span>
          <span className="ah-slash-meta">{note.result}</span>
        </Slash>
        <div className="ah-rule"><CreditRule items={['Your Name', 'The fall of the ordinary', '2026']} /></div>
      </section>
      <MoodLower
        index={<TravelIndex projects={projects} active={section === 'work' ? hover ?? featured.id : null} onHover={setHover} />}
        statementClassName={`tc-target${on('about')}`}
        mailClassName={`tc-target${on('contact')}`}
      />
    </ThemeRoot>
  );
}

mount(Draft4C);
