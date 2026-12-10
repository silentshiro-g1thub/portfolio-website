import { useEffect, useRef } from 'react';
import { Sparkle } from '../mood/kit';
import './marquee.css';

export interface MarqueeProps {
  items: string[];
  /** Placement and look, from marquee.css (e.g. `mq-left`). */
  className?: string;
  /** Scroll upward in a column instead of sideways. Turns sideways on narrow screens. */
  vertical?: boolean;
  /** Run the other way. */
  reverse?: boolean;
  /** Pixels per second, so short and long lists move at the same pace. */
  speed?: number;
  /** Visible caption and the region's accessible name. */
  label?: string;
}

/**
 * A marquee (also called a logo ticker or infinite slider): the list twice in a row, moved by one
 * CSS transform animation, so the second copy takes the first one's place and the loop never jumps.
 * Pauses on hover. Motion off: no movement, the list just sits there. Screen readers get the list once.
 */
export function Marquee({ items, className = '', vertical = false, reverse = false, speed = 40, label = 'Built with' }: MarqueeProps) {
  const track = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const t = track.current!;
    const size = () => {
      const copy = t.firstElementChild as HTMLElement;
      const len = getComputedStyle(t).flexDirection === 'column' ? copy.offsetHeight : copy.offsetWidth;
      t.style.setProperty('--mq-dur', `${Math.max(8, len / speed).toFixed(1)}s`);
    };
    const ro = new ResizeObserver(size);
    ro.observe(t);
    return () => ro.disconnect();
  }, [speed]);
  const list = (copy: boolean) => (
    <ul className="mq-list" aria-hidden={copy || undefined}>
      {items.map((i) => (
        <li key={i} className="mq-item">{i}<Sparkle className="mq-sep" size={9} /></li>
      ))}
    </ul>
  );
  return (
    <section className={`mq${vertical ? ' mq--v' : ''}${reverse ? ' mq--rev' : ''} ${className}`} aria-label={label}>
      <span className="mq-label">{label}</span>
      <div className="mq-view">
        <div className="mq-track" ref={track}>{list(false)}{list(true)}</div>
      </div>
    </section>
  );
}
