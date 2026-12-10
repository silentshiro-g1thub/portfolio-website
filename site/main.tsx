import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../src';
import './drafts/shared.css';
import { Round9 } from './drafts/r9/Page';
import { ResumeButton } from './drafts/final/ResumeButton';
import './drafts/r10/paper.css';
import './drafts/final/combine.css';

// The homepage is Final A (the drafts are in site/drafts; open /drafts/ while running `npm run dev`).
// Motion starts from the visitor's own reduced-motion setting; the switch in the corner overrides it
// and the choice is remembered in this browser.
const KEY = 'motion';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const saved = localStorage.getItem(KEY);
document.documentElement.dataset.motion = saved ?? (reduce.matches ? 'off' : 'on');
reduce.addEventListener('change', () => { if (!localStorage.getItem(KEY)) location.reload(); });

function MotionToggle() {
  const on = document.documentElement.dataset.motion !== 'off';
  const toggle = () => { localStorage.setItem(KEY, on ? 'off' : 'on'); location.reload(); };
  return (
    <button type="button" className="draft-motion" aria-pressed={on} onClick={toggle}>
      Animations {on ? 'on' : 'off'}
    </button>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Round9
      numerals="parallax"
      marquee="left2"
      fill={{ scrap: true, tape: true, note: true, sliver: true, drift: true, wall: true, frame: true }}
      extra={<ResumeButton />}
    />
    <MotionToggle />
  </StrictMode>,
);
