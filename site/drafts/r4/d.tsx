import { SpecTable, Slash, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, nav, projects } from '../data';
import { TravelIndex } from '../r3/TravelIndex';
import { useTravel } from '../r3/travel';
import { CreditRule, Glow, Grain, HaloRing, Light, Photo, PosterThumb } from '../mood/kit';
import { MoodLower } from '../mood/MoodLower';
import { useParallax } from '../mood/useParallax';
import '../r3/d.css';
import '../mood/fonts';
import '../mood/mood.css';
import './aura.css';
import './d.css';

// 4D. Knight (aura, black and white with blood red; interaction from 3D): Ferdinand I's armour lit
// silver under storm light, your name in red blackletter, a sword standing beside him, newsprint
// columns in the margins. In the list, a sticky stage shows the project the slash is on.
// Photographs: armour and sword (The Met, CC0), sun through clouds, dust (Unsplash).
function Draft4D() {
  useParallax();
  const t = useTravel(featured.id);
  const shownId = t.hover ?? featured.id;
  const shown = projects.find((p) => p.id === shownId)!;
  const note = cases[shownId];
  return (
    <ThemeRoot as="main" className="mood tr a4d">
      <Grain />
      <section className="ah" ref={t.heroRef} id="top">
        <div className="ah-bg" data-speed={0.12}><Photo name="aura/clouds-rays" eager /></div>
        <Light name="aura/dust" className="a4d-dust" data-depth={-12} />
        <div className="ah-vignette" />
        <header className="ah-top">
          <span>Your Name</span>
          <nav aria-label="Main">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        </header>

        <h1 className="a4d-name" data-speed={0.26}>Your Name</h1>
        <Glow name="cut-sword" className="ah-fig a4d-sword" data-speed={-0.05} />
        <Glow name="cut-ferdinand" className="ah-fig a4d-fig" data-speed={-0.1} alt="Steel armour of Emperor Ferdinand I" eager />

        <p className="ah-note a4d-col a4d-col--l">Swallow your pride and draw it again. A knight of the craft does not ship the first idea; he ships the one that survived every cut, every review, every late night that asked whether it was worth it.</p>
        <p className="ah-note a4d-col a4d-col--r">Posters for walls, identities for shops, interfaces for screens. All of it drawn by hand first, then built, so that what ships is exactly what was drawn.</p>
        <p className="ah-cap a4d-cap">The knight<br />of the craft</p>

        <Slash as="a" href={featured.href} className={`r2-slash ah-slash a4d-slash${t.heroSlashOn ? '' : ' is-gone'}`}>
          <span className="ah-slash-num">{featured.number}</span>
          <span className="ah-slash-title">{featured.title}</span>
          <span className="ah-slash-meta">{cases[featured.id].result}</span>
        </Slash>
        <div className="ah-rule"><CreditRule items={['Your Name', 'Honour the work', '2026']} /></div>
      </section>

      <MoodLower
        workClassName="td-work"
        index={
          <div className="td-grid">
            <TravelIndex projects={projects} active={t.active} onHover={t.setHover} />
            <aside className="td-stage a4d-stage" aria-live="polite" aria-label="Project preview">
              <HaloRing className="a4d-ring" />
              <div className="a4d-thumb" key={shown.id}><PosterThumb id={shown.id} title={shown.title} number={shown.number} /></div>
              <div className="td-facts">
                <p className="td-summary">{note.summary}</p>
                <SpecTable items={[{ label: 'Role', value: note.role }, { label: 'Result', value: note.result }]} />
              </div>
            </aside>
          </div>
        }
      />
    </ThemeRoot>
  );
}

mount(Draft4D);
