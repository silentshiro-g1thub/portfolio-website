import { mount } from '../mount';
import { CreditRule, Glow, Light, Photo } from '../mood/kit';
import { IcarusPage } from './IcarusPage';
import './d.css';

// 5D. Triptych: the story told in three gold arches, the reach, the ascent and the victory, with
// your name set wide across the top. Photographs: angels (Claire Satera, Juan Muñoz), Victory
// (Ezgi Deliklitas), sunbeams and golden light (Unsplash).
const arches = [
  { cls: 'd5-arch--l', bg: 'aura/gold-light', fig: 'aura/cut-angel-reach', cap: 'I. Reach', alt: 'A marble angel reaching up' },
  { cls: 'd5-arch--c', bg: 'aura/sun-rays', fig: 'aura/cut-angel-marble', cap: 'II. Ascend', alt: 'A marble angel holding a scourge' },
  { cls: 'd5-arch--r', bg: 'aura/clouds-rays', fig: 'aura/cut-victory', cap: 'III. Prevail', alt: 'A winged Victory holding a wreath' },
];

function Draft5D() {
  return (
    <IcarusPage
      className="d5"
      hero={(k) => (
        <section className="ah" id="top">
          <Light name="aura/dust" className="d5-dust" data-speed={-0.2} />
          <div className="ah-frame" />
          {k.top}
          <h1 className="m-didone d5-name" data-speed={0.2}>Your Name</h1>
          <p className="ah-cap d5-sub">Posters, identities and interfaces, drawn close to the sun</p>
          {arches.map((a, i) => (
            <figure key={a.cap} className={`d5-arch ${a.cls}`} data-speed={[0.08, 0.02, 0.12][i]}>
              <div className="d5-arch-bg"><Photo name={a.bg} eager /></div>
              <Glow name={a.fig} className="d5-arch-fig" alt={a.alt} eager />
              <figcaption className="d5-cap">{a.cap}</figcaption>
            </figure>
          ))}
          {k.slash('d5-slash')}
          <div className="ah-rule"><CreditRule items={['Your Name', 'A triptych', '2026']} /></div>
        </section>
      )}
    />
  );
}

mount(Draft5D);
