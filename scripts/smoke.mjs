#!/usr/bin/env node
// Smoke test for a running site (no dependencies). Start the site first, then:
//   npm run smoke                              checks http://localhost:3000
//   npm run smoke -- https://resoluteelevator.com    checks a deployed site
// Exits 1 when anything fails, so it can gate a deployment.
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '');
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); if (!ok) console.log(`  FAIL  ${name}${detail ? '  ' + detail : ''}`); };
const get = (path, init = {}) => fetch(BASE + path, { redirect: 'manual', ...init });
const text = async (path) => { const r = await get(path); return { r, body: await r.text() }; };
const pool = async (items, n, fn) => { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };

console.log(`Smoke test: ${BASE}`);

// --- homepage: content, SEO, security headers
{
  const { r, body } = await text('/');
  check('home responds 200', r.status === 200, String(r.status));
  check('home <title>', /<title>[^<]{10,}<\/title>/.test(body));
  check('home meta description', /<meta name="description" content="[^"]{40,}"/.test(body));
  check('home canonical link', /<link rel="canonical" href="https?:\/\/[^"]+"/.test(body));
  check('home Open Graph image', /<meta property="og:image" content="https?:\/\/[^"]+"/.test(body));
  check('home Twitter card', /<meta name="twitter:card" content="summary_large_image"/.test(body));
  check('home structured data', /application\/ld\+json/.test(body) && /"@type":"Organization"/.test(body));
  check('home has one <h1>', (body.match(/<h1[\s>]/g) || []).length === 1);
  check('no Google Fonts requests', !/fonts\.(googleapis|gstatic)\.com/.test(body));
  const h = r.headers;
  check('header x-content-type-options', h.get('x-content-type-options') === 'nosniff');
  check('header x-frame-options', !!h.get('x-frame-options'));
  check('header referrer-policy', !!h.get('referrer-policy'));
  check('header strict-transport-security', !!h.get('strict-transport-security'));
  check('header permissions-policy', !!h.get('permissions-policy'));
  check('x-powered-by is hidden', !h.get('x-powered-by'));
}

// --- crawlers
{
  const { r, body } = await text('/robots.txt');
  check('robots.txt responds', r.status === 200);
  check('robots.txt names the sitemap or blocks everything', /Sitemap: /i.test(body) || /Disallow: \/\s*$/m.test(body));
}
const sm = await text('/sitemap.xml');
const urls = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
check('sitemap.xml lists the pages', sm.r.status === 200 && urls.length >= 70, `${urls.length} urls`);

// --- every page in the sitemap renders
{
  const bad = [];
  await pool(urls, 8, async (p) => {
    try {
      const { r, body } = await text(p);
      const h1 = (body.match(/<h1[\s>]/g) || []).length;
      if (r.status !== 200 || !/<title>[^<]+<\/title>/.test(body) || h1 !== 1) bad.push(`${p} [${r.status}, h1=${h1}]`);
    } catch (e) { bad.push(`${p} [${e.message}]`); }
  });
  check(`all ${urls.length} sitemap pages render (200, title, one h1)`, bad.length === 0, bad.slice(0, 5).join('; '));
}

// --- icons, social image, fonts
for (const [p, type] of [['/og.png', 'image/png'], ['/icon.png', 'image/png'], ['/apple-icon.png', 'image/png'], ['/favicon.ico', 'image/']]) {
  const r = await get(p);
  check(`${p} (${type})`, r.status === 200 && (r.headers.get('content-type') || '').includes(type), `${r.status} ${r.headers.get('content-type')}`);
}
for (const f of ['dm-sans-latin.woff2', 'dm-sans-latin-ext.woff2', 'red-hat-display-latin.woff2', 'red-hat-display-latin-ext.woff2']) {
  const r = await get(`/fonts/${f}`);
  check(`font ${f} cached for a year`, r.status === 200 && /max-age=31536000/.test(r.headers.get('cache-control') || ''), `${r.status}`);
}

// --- 404 and redirects
{
  const { r, body } = await text('/this-page-does-not-exist');
  check('unknown URL gives 404', r.status === 404, String(r.status));
  check('404 page is the branded one', /doesn.t exist/i.test(body));
  const aliases = JSON.parse(readFileSync(resolve(ROOT, 'lib/aliases.json'), 'utf8'));
  const sample = Object.entries(aliases).slice(0, 6);
  const wrong = [];
  for (const [from, to] of sample) {
    const rr = await get(from);
    const loc = (rr.headers.get('location') || '').replace(BASE, '');
    if (![301, 308].includes(rr.status) || loc !== to) wrong.push(`${from} -> ${rr.status} ${loc}`);
  }
  check(`${sample.length} old URLs redirect to the right page`, wrong.length === 0, wrong.join('; '));
}

// --- contact form API
{
  const post = (body) => get('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) });
  check('contact API rejects GET', (await get('/api/contact')).status === 405);
  check('contact API rejects bad JSON', (await post('not json')).status === 400);
  check('contact API rejects an empty message', (await post({ subject: 'Hi', lines: [] })).status === 400);
  check('contact API rejects oversized input', (await post({ subject: 'Hi', lines: ['x'.repeat(5000)] })).status === 400);
  const bot = await post({ subject: 'Hi', lines: ['Name: bot'], website: 'http://spam.example' });
  check('contact API swallows honeypot posts', bot.status === 200 && (await bot.json()).ok === true);
  const real = await post({ subject: 'Smoke test', lines: ['Name: Smoke Test', 'Email: smoke@example.com'] });
  check('contact API answers 200 (configured) or 501 (falls back to mail app)', [200, 501].includes(real.status), String(real.status));
}

const failed = results.filter((x) => !x.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
process.exit(failed.length ? 1 : 0);
