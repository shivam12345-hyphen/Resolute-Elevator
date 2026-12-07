// TEMPORARY dev-only helper: fetches a URL from the original site on the dev machine. Delete after scraping.
export const dynamic = 'force-dynamic';
export async function GET(req) {
  if (process.env.NODE_ENV === 'production') return new Response('off', { status: 404 });
  const u = new URL(req.url).searchParams.get('url') || '';
  if (!/^https:\/\/(darkturquoise-lion-454149\.hostingersite\.com|resoluteelevator\.com)\//.test(u)) return new Response('bad url', { status: 400 });
  const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0' } });
  return new Response(await r.text(), { status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'text/plain' } });
}
