import { useState, type ReactNode } from 'react';
import { owner } from '../data';
import { CreditRule, Glow, Light, Photo, Sparkles } from '../mood/kit';
import { IcarusPage, type WorkKit } from '../r5/IcarusPage';
import { Dawn, type DawnOptions } from './Dawn';
import { useCaseStudy } from './CaseStudy';
import '../r5/b.css';
import '../r6/enter.css';

const HERO_IMAGES = ['aura/clouds-rays', 'aura/cut-angel-reach', 'aura/gold-light', 'aura/feather'];

/**
 * 5B Daylight with the combined loader (6A + 6B + 6D) and working links: the slash and every
 * project open the case study; the nav scrolls to real sections.
 */
export function DawnPage({ opts, work, className = '', heroExtra }: {
  opts: DawnOptions;
  work?: (k: WorkKit) => ReactNode;
  className?: string;
  /** More layers in the hero (e.g. the stack marquee). */
  heroExtra?: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const cs = useCaseStudy();
  return (
    <IcarusPage
      className={`g5-day b5 r6 r6--dawn ${className}${ready ? ' r6-ready' : ''}`}
      work={work}
      onClickCapture={cs.onClickCapture}
      overlay={cs.overlay}
      hero={(k) => (
        <>
          <Dawn images={HERO_IMAGES} opts={opts} onReveal={() => setReady(true)} />
          <section className="ah" id="top">
            <div className="ah-bg" data-speed={0.12}><Photo name="aura/clouds-rays" eager /></div>
            <Light name="aura/gold-light" className="b5-sun" data-depth={-20} />
            <div className="ah-vignette b5-vignette" />
            {k.top}
            <h1 className="m-didone b5-name" data-speed={0.3}><span className="r6-name">{owner}</span></h1>
            <Glow name="aura/cut-angel-reach" className="ah-fig b5-fig" data-speed={-0.1} alt="A marble angel reaching up" eager />
            <p className="m-didone b5-sub">Fly close<br />to the sun</p>
            <p className="ah-note b5-note">AI-native engineer in the Philippines. Offline-first apps, databases that refuse a double booking, a multiplayer game in Godot: each one built to hold.</p>
            <Sparkles className="b5-spark" n={3} size={12} />
            {k.slash('b5-slash', 'Read the case study')}
            {heroExtra}
            <div className="ah-rule"><CreditRule items={[owner, 'AI-native engineer', 'Philippines']} /></div>
          </section>
        </>
      )}
    />
  );
}
