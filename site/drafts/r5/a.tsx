import { mount } from '../mount';
import { CreditRule, Glow, Light, Photo } from '../mood/kit';
import { IcarusPage } from './IcarusPage';
import '../r4/c.css';

// 5A. Icarus, finished: 4C's hero unchanged, and the gold carried down the whole page: the list,
// a sculpture behind the statement and a sun halo behind the email.
function Draft5A() {
  return (
    <IcarusPage
      className="a4c"
      hero={(k) => (
        <section className="ah" id="top">
          <div className="ah-bg" data-speed={0.12}><Photo name="aura/sun-rays" eager /></div>
          <Light name="aura/gold-light" className="a4c-gold" data-depth={-16} />
          <Light name="aura/dust" className="a4c-dust" data-speed={-0.2} />
          <div className="ah-vignette" />
          <div className="ah-frame" />
          {k.top}
          <h1 className="m-didone a4c-name" data-speed={0.3}>Your Name</h1>
          <Glow name="aura/cut-angel-marble" className="ah-fig a4c-fig" data-speed={-0.1} alt="A marble angel holding a scourge" eager />
          <p className="m-didone a4c-title-sm">The fall of the ordinary</p>
          <p className="ah-note a4c-note">Never regret the leap. Every project is a flight toward one bright idea: posters, identities and interfaces, drawn close to the sun and built to hold.</p>
          <p className="ah-vert a4c-vert">Selected works · Volume 2026</p>
          {k.slash('a4c-slash')}
          <div className="ah-rule"><CreditRule items={['Your Name', 'The fall of the ordinary', '2026']} /></div>
        </section>
      )}
    />
  );
}

mount(Draft5A);
