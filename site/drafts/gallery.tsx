import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeRoot } from '../../src';
import './shared.css';
import './gallery.css';
import { rounds } from './rounds';

// Scale each 1440px-wide live preview to the width of its card.
function useFrameScale() {
  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).style.setProperty('--g-scale', String(e.contentRect.width / 1440));
    });
    document.querySelectorAll('.g-frame').forEach((f) => ro.observe(f));
    return () => ro.disconnect();
  }, []);
}

function Gallery() {
  useFrameScale();
  return (
    <ThemeRoot as="main" theme="paper" className="g">
      <header className="g-head">
        <h1 className="pf-display pf-display--l">Portfolio drafts</h1>
        <p>Ten rounds, five homepages each. Open one full size, then say what to keep, change or drop for the next round.</p>
      </header>
      {[...rounds].sort((a, b) => b.n - a.n).map((r) => (
        <section key={r.n} className="g-round" aria-labelledby={`round-${r.n}`}>
          <h2 id={`round-${r.n}`} className="g-round-title">{r.n > 10 ? 'Final round' : `Round ${r.n} of 10`}</h2>
          <p className="g-brief">{r.brief}</p>
          <ul className="g-grid">
            {r.drafts.map((d) => (
              <li key={d.id} className="g-card">
                <a href={`./${d.id}.html`} className="g-frame" aria-label={`Open ${d.title} full size`}>
                  <iframe src={`./${d.id}.html`} title={d.title} loading="lazy" tabIndex={-1} />
                </a>
                <h3 className="g-title"><a href={`./${d.id}.html`}>{d.title}</a></h3>
                <p className="g-idea">{d.idea}</p>
                <p className="g-bold">{d.bold}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </ThemeRoot>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);
