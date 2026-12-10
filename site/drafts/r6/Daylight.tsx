import { useState } from 'react';
import { owner } from '../data';
import { CreditRule, Glow, Light, Photo, Sparkles } from '../mood/kit';
import { IcarusPage } from '../r5/IcarusPage';
import { Loader, type LoaderVariant } from './Loader';
import '../r5/b.css';
import './enter.css';

/** The images the hero cannot show without: the loader waits for these. */
const HERO_IMAGES = ['aura/clouds-rays', 'aura/cut-angel-reach', 'aura/gold-light'];

/**
 * 5B Daylight with a loading transition. The loader covers the page while the hero's images load;
 * as it exits, the hero plays its entrance underneath (transform and opacity only).
 */
export function Daylight({ variant }: { variant: LoaderVariant }) {
  const [ready, setReady] = useState(false);
  return (
    <IcarusPage
      className={`g5-day b5 r6 r6--${variant}${ready ? ' r6-ready' : ''}`}
      hero={(k) => (
        <>
          <Loader variant={variant} images={HERO_IMAGES} onReveal={() => setReady(true)} />
          <section className="ah" id="top">
            <div className="ah-bg" data-speed={0.12}><Photo name="aura/clouds-rays" eager /></div>
            <Light name="aura/gold-light" className="b5-sun" data-depth={-20} />
            <div className="ah-vignette b5-vignette" />
            {k.top}
            <h1 className="m-didone b5-name" data-speed={0.3}><span className="r6-name">{owner}</span></h1>
            <Glow name="aura/cut-angel-reach" className="ah-fig b5-fig" data-speed={-0.1} alt="A marble angel reaching up" eager />
            <p className="m-didone b5-sub">Fly close<br />to the sun</p>
            <p className="ah-note b5-note">Never regret the leap. Posters, identities and interfaces, each one a flight toward a single bright idea, drawn by hand and built to hold.</p>
            <Sparkles className="b5-spark" n={3} size={12} />
            {k.slash('b5-slash')}
            <div className="ah-rule"><CreditRule items={[owner, 'Daylight', '2026']} /></div>
          </section>
        </>
      )}
    />
  );
}
