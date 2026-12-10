import { useEffect, useRef } from 'react';
import { mount } from '../mount';
import { CreditRule, Glow, Light, Photo } from '../mood/kit';
import { IcarusPage } from './IcarusPage';
import '../r4/c.css';
import './c.css';

// 5C. The fall: the hero holds still while you scroll through it, and the story plays out. The angel
// sinks and tilts, the sunlight fades and the letters of your name drift apart, then the page moves
// on to the work. Same photographs as 4C.
function useFall() {
  const track = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = track.current;
    if (!el || document.documentElement.dataset.motion === 'off') return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(frame); };
  }, []);
  return track;
}

function Draft5C() {
  const track = useFall();
  return (
    <IcarusPage
      className="a4c c5"
      hero={(k) => (
        <section className="c5-track" id="top" ref={track}>
          <div className="ah c5-pin">
            <div className="ah-bg c5-bg"><Photo name="aura/sun-rays" eager /></div>
            <Light name="aura/gold-light" className="a4c-gold c5-light" />
            <Light name="aura/dust" className="a4c-dust" />
            <div className="ah-vignette" />
            <div className="ah-frame" />
            {k.top}
            <h1 className="m-didone a4c-name c5-name">Your Name</h1>
            <Glow name="aura/cut-angel-marble" className="ah-fig a4c-fig c5-fig" alt="A marble angel holding a scourge" eager />
            <p className="m-didone a4c-title-sm c5-sub">The fall of the ordinary</p>
            <p className="ah-note a4c-note">Never regret the leap. Every project is a flight toward one bright idea: posters, identities and interfaces, drawn close to the sun and built to hold.</p>
            <p className="ah-vert a4c-vert">Scroll to fall</p>
            {k.slash('a4c-slash')}
            <div className="ah-rule"><CreditRule items={['Your Name', 'The fall', '2026']} /></div>
          </div>
        </section>
      )}
    />
  );
}

mount(Draft5C);
