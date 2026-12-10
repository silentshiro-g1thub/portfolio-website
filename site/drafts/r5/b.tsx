import { mount } from '../mount';
import { CreditRule, Glow, Light, Photo, Sparkles } from '../mood/kit';
import { IcarusPage } from './IcarusPage';
import './b.css';

// 5B. Daylight: the Icarus story in full sun. A bright gold sky, ink type, your name in a tall red
// Didone like the ICARUS pin, and an angel reaching up toward the light.
// Photographs: angel (Claire Satera), sun through clouds (Michael Kroul), golden light (Liana S).
function Draft5B() {
  return (
    <IcarusPage
      className="g5-day b5"
      hero={(k) => (
        <section className="ah" id="top">
          <div className="ah-bg" data-speed={0.12}><Photo name="aura/clouds-rays" eager /></div>
          <Light name="aura/gold-light" className="b5-sun" data-depth={-20} />
          <div className="ah-vignette b5-vignette" />
          {k.top}
          <h1 className="m-didone b5-name" data-speed={0.3}>Your Name</h1>
          <Glow name="aura/cut-angel-reach" className="ah-fig b5-fig" data-speed={-0.1} alt="A marble angel reaching up" eager />
          <p className="m-didone b5-sub">Fly close<br />to the sun</p>
          <p className="ah-note b5-note">Never regret the leap. Posters, identities and interfaces, each one a flight toward a single bright idea, drawn by hand and built to hold.</p>
          <Sparkles className="b5-spark" n={3} size={12} />
          {k.slash('b5-slash')}
          <div className="ah-rule"><CreditRule items={['Your Name', 'Daylight', '2026']} /></div>
        </section>
      )}
    />
  );
}

mount(Draft5B);
