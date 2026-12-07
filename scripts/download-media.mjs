#!/usr/bin/env node
// Copies every picture and PDF the site uses (the old WordPress "wp-content/uploads" files) into
// public/media, so the site stops depending on the staging host.
//
//   npm run media                          download everything missing from the staging host
//   npm run media -- --from https://resoluteelevator.com    use another host (the live site)
//   npm run media -- --dry                 only list what would be fetched
//
// When every file is in place it writes .env.production with NEXT_PUBLIC_MEDIA_BASE=/media, which
// makes the site read all media from its own /media folder. Re-running only fetches what is missing.
// Needs Node 18+ and internet access to the source host.
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
};
const FROM = opt('from', 'https://darkturquoise-lion-454149.hostingersite.com').replace(/\/+$/, '');
const OUT = resolve(opt('out', join(ROOT, 'public', 'media')));
const ENV_FILE = resolve(opt('env-out', join(ROOT, '.env.production')));
const DRY = args.includes('--dry');
const CONCURRENCY = 6;

// 1) every upload path mentioned anywhere in the content or the code
const SOURCES = ['content', 'components', 'app', 'lib'];
const RE = /(?:https?:\/\/[a-zA-Z0-9.-]+)?\/wp-content\/uploads\/([^"'\s)\\<>]+)/g;
const found = new Set();
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (/\.(json|js|mjs|css)$/.test(name)) {
      for (const m of readFileSync(p, 'utf8').matchAll(RE)) found.add(m[1].split(/[?#]/)[0]);
    }
  }
};
for (const d of SOURCES) if (existsSync(join(ROOT, d))) walk(join(ROOT, d));
const files = [...found].sort();
console.log(`${files.length} media files referenced. Source: ${FROM}  Target: ${OUT}`);
if (DRY) { files.forEach((f) => console.log('  ' + f)); process.exit(0); }

// 2) download what is missing
const dest = (rel) => {
  const decoded = decodeURIComponent(rel);
  const full = resolve(OUT, decoded);
  if (!full.startsWith(OUT + sep)) throw new Error(`unsafe path: ${rel}`);
  return full;
};
const have = (rel) => { try { return statSync(dest(rel)).size > 0; } catch (e) { return false; } };

async function get(rel) {
  const url = `${FROM}/wp-content/uploads/${rel}`;
  let last;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { redirect: 'follow' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (!buf.length) throw new Error('empty response');
      const target = dest(rel);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, buf);
      return buf.length;
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
  throw last;
}

const todo = files.filter((f) => !have(f));
console.log(`${files.length - todo.length} already present, ${todo.length} to fetch.`);
const failed = [];
let done = 0, bytes = 0;
const queue = [...todo];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) {
    const rel = queue.shift();
    try { bytes += await get(rel); } catch (e) { failed.push(`${rel}  (${e.message})`); }
    done++;
    if (done % 25 === 0 || done === todo.length) console.log(`  ${done}/${todo.length}`);
  }
}));

// 3) report, and switch the site over only when nothing is missing
if (failed.length) {
  console.error(`\n${failed.length} file(s) could not be downloaded:`);
  failed.forEach((f) => console.error('  ' + f));
  console.error('\nThe site keeps loading media from the old host. Fix the list above (or try --from https://resoluteelevator.com) and run again.');
  process.exit(1);
}
writeFileSync(ENV_FILE, '# written by scripts/download-media.mjs: serve all pictures and PDFs from this site\nNEXT_PUBLIC_MEDIA_BASE=/media\n');
console.log(`\nDone. Downloaded ${(bytes / 1048576).toFixed(1)} MB. Wrote ${ENV_FILE}.`);
console.log('Rebuild (npm run build) so every page points at /media.');
