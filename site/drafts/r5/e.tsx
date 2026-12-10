import { mount } from '../mount';
import { CreditRule, Glow, Light, Photo, Sparkles } from '../mood/kit';
import { IcarusPage } from './IcarusPage';
import './e.css';

// 5E. Sun halo: a sun halo hangs behind the angel's head and drifts with your pointer, the gold light
// following you around the page. Your name splits either side of her.
// Photographs: angel (Juan Muñoz), sun halo (Chris Weiher), sunbeams, golden light (Unsplash).
function Draft5E() {
  return (
    <IcarusPage
      className="e5"
      hero={(k) => (
        <section className="ah" id="top">
          <div className="ah-bg" data-speed={0.1}><Photo name="aura/sun-rays" eager /></div>
          <Light name="aura/sun-halo" className="e5-halo" data-depth={-34} />
          <Light name="aura/gold-light" className="e5-follow" data-depth={70} />
          <div className="ah-vignette" />
          <div className="ah-frame" />
          {k.top}
          <h1 className="m-didone e5-name">
            <span className="e5-w e5-w--l" data-speed={0.25}>Your</span>
            <span className="e5-w e5-w--r" data-speed={0.25}>Name</span>
          </h1>
          <Glow name="aura/cut-angel-marble" className="ah-fig e5-fig" data-speed={-0.1} alt="A marble angel holding a scourge" eager />
          <Sparkles className="e5-spark" n={3} size={12} />
          <p className="ah-note e5-note e5-note--l">Never regret the leap. Every project is a flight toward one bright idea.</p>
          <p className="ah-note e5-note e5-note--r">Posters, identities and interfaces, drawn close to the sun and built to hold.</p>
          {k.slash('e5-slash')}
          <div className="ah-rule"><CreditRule items={['Your Name', 'Under the sun', '2026']} /></div>
        </section>
      )}
    />
  );
}

mount(Draft5E);
