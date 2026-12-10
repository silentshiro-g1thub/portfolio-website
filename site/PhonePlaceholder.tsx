// Stand-in for the hero subject until you have a real cut-out render of your work.
export function PhonePlaceholder() {
  const bar = (w: string, bg: string, h = 8) => <div style={{ height: h, width: w, background: bg }} />;
  return (
    <div
      role="img"
      aria-label="Placeholder for the featured project's cut-out render"
      style={{ background: 'var(--ink-950)', borderRadius: 40, padding: 12, height: '100%' }}
    >
      <div style={{ height: '100%', borderRadius: 30, background: 'var(--paper-50)', overflow: 'hidden' }}>
        <div style={{ height: '25%', background: 'var(--teal-600)' }} />
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {bar('70%', 'var(--ink-950)', 14)}
          {bar('90%', 'var(--paper-200)')}
          {bar('80%', 'var(--paper-200)')}
          <div style={{ height: 44, marginTop: 16, border: '1px solid var(--ink-600)' }} />
          <div style={{ height: 44, border: '1px solid var(--ink-600)' }} />
        </div>
      </div>
    </div>
  );
}
