'use client';
import { useEffect } from 'react';
import SmartLink from '@/components/SmartLink';

// Shown when a page fails while it renders in the browser: a calm message and a way out.
export default function Error({ error, reset }: { error: globalThis.Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <main style={{ minHeight: '100svh', display: 'grid', placeItems: 'center', padding: '24px', textAlign: 'center' }}>
      <div style={{ maxWidth: 520 }}>
        <p style={{ fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: 13, color: 'var(--mut)' }}>Something went wrong</p>
        <h1 style={{ fontSize: 'clamp(32px,6vw,52px)', lineHeight: 1.05, letterSpacing: '-.03em', margin: '14px 0 12px' }}>The elevator is stuck between floors</h1>
        <p style={{ color: 'var(--mut)', marginBottom: 26 }}>We could not load this page. Try again, or head back to the lobby.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn dark" type="button" onClick={() => reset()}>Try again</button>
          <SmartLink className="btn ghost" href="/">Back to home</SmartLink>
        </div>
      </div>
    </main>
  );
}
