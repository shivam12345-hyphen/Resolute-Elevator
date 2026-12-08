// Client helper for the contact forms: posts to /api/contact (see app/api/contact/route.js).
// 'sent'      the message went out
// 'fallback'  no mail service is set up (or the visitor is offline): open the e-mail app instead
// 'error'     the service refused or failed: ask the visitor to try again
export async function sendRequest({ subject, lines, website = '' }: { subject: string; lines: string[]; website?: string }): Promise<'sent' | 'fallback' | 'error'> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, lines, website }),
    });
    if (res.ok) return 'sent';
    if (res.status === 501) return 'fallback';
    return 'error';
  } catch {
    return 'fallback';
  }
}
