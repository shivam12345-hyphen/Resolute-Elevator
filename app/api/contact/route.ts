import { EMAIL } from '@/components/data';

// Contact / download-request forms post here. The message is e-mailed with Resend
// (https://resend.com) when RESEND_API_KEY and CONTACT_FROM are set. Without them the route answers
// 501 and the forms fall back to opening the visitor's e-mail app, exactly as before.
//   RESEND_API_KEY   API key
//   CONTACT_FROM     a verified sender, e.g. "Resolute Elevator <website@resoluteelevator.com>"
//   CONTACT_TO       where messages go (default: the address shown on the site)
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_LINES = 80;
const MAX_LINE = 2000;
const MAX_TOTAL = 16000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;
const hits = new Map<string, number[]>(); // best-effort per-instance limit on top of the honeypot

const reply = (body: { ok: boolean; error?: string }, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_HITS;
}

export async function POST(request: Request) {
  let data: { subject?: unknown; lines?: unknown; website?: unknown } | null;
  try { data = await request.json(); } catch { return reply({ ok: false, error: 'bad_request' }, 400); }
  const { subject, lines, website } = data || {};

  if (website) return reply({ ok: true }); // honeypot filled: a bot. Pretend it worked.

  const okLines = Array.isArray(lines) && lines.length > 0 && lines.length <= MAX_LINES
    && lines.every((l: unknown) => typeof l === 'string' && l.length <= MAX_LINE)
    && lines.join('\n').length <= MAX_TOTAL;
  if (typeof subject !== 'string' || !subject.trim() || subject.length > 140 || !okLines) {
    return reply({ ok: false, error: 'invalid' }, 400);
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return reply({ ok: false, error: 'not_configured' }, 501);

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return reply({ ok: false, error: 'rate_limited' }, 429);

  const text = (lines as string[]).join('\n');
  const replyTo = (text.match(/[^\s:<>]+@[^\s<>]+\.[A-Za-z]{2,}/) || [])[0];
  try {
    const res = await fetch(process.env.RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO || EMAIL],
        subject: `[Website] ${subject.trim()}`,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!res.ok) return reply({ ok: false, error: 'send_failed' }, 502);
    return reply({ ok: true });
  } catch {
    return reply({ ok: false, error: 'send_failed' }, 502);
  }
}
