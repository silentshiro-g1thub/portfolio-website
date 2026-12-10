import type { CSSProperties } from 'react';

export type SubjectKind = 'phone' | 'phone-alt' | 'poster' | 'poster-alt' | 'box' | 'swatches';

const fill: CSSProperties = { width: '100%', height: '100%' };

/** Stand-ins for cut-out project images, until real renders exist. */
export function Subject({ kind, label }: { kind: SubjectKind; label: string }) {
  const aria = { role: 'img' as const, 'aria-label': `Placeholder image for ${label}` };
  if (kind === 'phone' || kind === 'phone-alt') {
    const alt = kind === 'phone-alt';
    return (
      <div {...aria} style={{ ...fill, background: 'var(--ink-950)', borderRadius: 40, padding: 12 }}>
        <div style={{ height: '100%', borderRadius: 30, background: 'var(--paper-50)', overflow: 'hidden' }}>
          <div style={{ height: alt ? '12%' : '26%', background: alt ? 'var(--ink-950)' : 'var(--teal-600)' }} />
          <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ height: 14, width: '70%', background: 'var(--ink-950)' }} />
            <div style={{ height: 8, width: '90%', background: 'var(--paper-200)' }} />
            <div style={{ height: 8, width: '78%', background: 'var(--paper-200)' }} />
            {alt ? (
              <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} style={{ height: 40, background: i === 1 ? 'var(--teal-600)' : 'var(--paper-200)' }} />
                ))}
              </div>
            ) : (
              <>
                <div style={{ height: 44, marginTop: 16, border: '1px solid var(--ink-600)' }} />
                <div style={{ height: 44, border: '1px solid var(--ink-600)' }} />
              </>
            )}
          </div>
        </div>
      </div>
    );
  }
  if (kind === 'poster' || kind === 'poster-alt') {
    const alt = kind === 'poster-alt';
    return (
      <div {...aria} style={{ ...fill, background: alt ? 'var(--ink-950)' : 'var(--paper-50)', padding: '10%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ aspectRatio: '1', width: alt ? '60%' : '86%', borderRadius: '50%', background: alt ? 'var(--paper-50)' : 'var(--teal-600)', alignSelf: alt ? 'flex-end' : 'center' }} />
        <div style={{ display: 'grid', gap: 8 }}>
          <div style={{ height: 22, width: '80%', background: alt ? 'var(--paper-50)' : 'var(--ink-950)' }} />
          <div style={{ height: 8, width: '50%', background: alt ? 'var(--teal-300)' : 'var(--ink-600)' }} />
        </div>
      </div>
    );
  }
  if (kind === 'box') {
    return (
      <div {...aria} style={{ ...fill, display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ width: '100%', aspectRatio: '1', background: 'var(--paper-50)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: '28%', background: 'var(--ink-950)' }} />
          <div style={{ flex: 1, display: 'grid', placeItems: 'center' }}>
            <div style={{ width: '44%', aspectRatio: '1', borderRadius: '50%', border: '10px solid var(--teal-600)' }} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div {...aria} style={{ ...fill, display: 'flex', alignItems: 'flex-end', gap: '4%' }}>
      {['var(--teal-950)', 'var(--teal-800)', 'var(--teal-600)', 'var(--teal-300)', 'var(--paper-50)'].map((c, i) => (
        <div key={c} style={{ flex: 1, height: `${60 + i * 8}%`, background: c, outline: '1px solid var(--teal-300)' }} />
      ))}
    </div>
  );
}
