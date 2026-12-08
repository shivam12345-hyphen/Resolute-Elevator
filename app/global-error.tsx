'use client';

// Last-resort error page: replaces the whole document, so it carries its own tags and styles.
export default function GlobalError({ reset }: { error?: globalThis.Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#F3F1EC', color: '#141517' }}>
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center' }}>
          <div style={{ maxWidth: 520 }}>
            <h1 style={{ fontSize: 40, lineHeight: 1.1, margin: '0 0 12px' }}>Something went wrong</h1>
            <p style={{ margin: '0 0 24px', color: '#5D6066' }}>We could not load this page. Please try again.</p>
            <button type="button" onClick={() => reset()} style={{ background: '#141517', color: '#fff', border: 0, borderRadius: 999, padding: '14px 26px', fontSize: 16, cursor: 'pointer' }}>Try again</button>
          </div>
        </main>
      </body>
    </html>
  );
}
