import { StrictMode, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src';
import './shared.css';

/*
 * Motion follows the system's reduced-motion setting unless the drafts switch overrides it.
 * Stored per browser so the choice holds across every draft.
 */
const KEY = 'drafts-motion';
export function initMotion() {
  const saved = localStorage.getItem(KEY);
  const systemOff = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.dataset.motion = saved ?? (systemOff ? 'off' : 'on');
}
initMotion();

function MotionSwitch() {
  const [on] = useState(document.documentElement.dataset.motion !== 'off');
  const toggle = () => {
    localStorage.setItem(KEY, on ? 'off' : 'on');
    location.reload();
  };
  return (
    <button type="button" className="draft-motion" aria-pressed={on} onClick={toggle}>
      Motion {on ? 'on' : 'off'}
    </button>
  );
}

export function mount(Draft: ComponentType) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Draft />
      <MotionSwitch />
    </StrictMode>,
  );
}
