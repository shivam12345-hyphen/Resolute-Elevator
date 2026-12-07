// TEMPORARY dev-only helper: saves scraped JSON snapshots into ./content. Delete after scraping.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
export const dynamic = 'force-dynamic';
export async function POST(req) {
  if (process.env.NODE_ENV === 'production') return new Response('off', { status: 404 });
  const { file, json } = await req.json();
  if (!/^[a-z0-9_\-\/]+\.json$/i.test(file) || file.includes('..')) return new Response('bad file', { status: 400 });
  const full = path.join(process.cwd(), 'content', file);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, JSON.stringify(json));
  return Response.json({ ok: true, file, bytes: JSON.stringify(json).length });
}
