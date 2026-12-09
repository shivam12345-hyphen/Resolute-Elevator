// Turns Resolute's published drawing PDFs into images the homepage can show.
// Run by `npm run dev` automatically, or by hand with `npm run drawings`.
// Needs one of: pdftoppm (poppler), or macOS (qlmanage / sips). Skips files that already exist.
// If nothing can be downloaded or converted it says so and exits 0; the homepage then shows its illustrative sheet.
import { readFileSync, existsSync, mkdirSync, writeFileSync, readdirSync, copyFileSync, rmSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://darkturquoise-lion-454149.hostingersite.com/wp-content/uploads/';
const list = JSON.parse(readFileSync(join(root, 'content/drawings.json'), 'utf8'));
const outDir = join(root, 'public/drawings');
mkdirSync(outDir, { recursive: true });

const has = (cmd) => { try { execFileSync('which', [cmd], { stdio: 'ignore' }); return true; } catch { return false; } };

function toPng(pdf, out, tmp) {
  if (has('pdftoppm')) {
    execFileSync('pdftoppm', ['-png', '-r', '140', '-f', '1', '-l', '1', '-singlefile', pdf, join(tmp, 'p')], { stdio: 'ignore' });
    copyFileSync(join(tmp, 'p.png'), out); return 'pdftoppm';
  }
  if (has('qlmanage')) {
    execFileSync('qlmanage', ['-t', '-s', '2200', '-o', tmp, pdf], { stdio: 'ignore' });
    const f = readdirSync(tmp).find((n) => n.endsWith('.png'));
    if (f) { copyFileSync(join(tmp, f), out); return 'qlmanage'; }
  }
  if (has('sips')) {
    execFileSync('sips', ['-s', 'format', 'png', '-Z', '2200', pdf, '--out', out], { stdio: 'ignore' });
    return 'sips';
  }
  throw new Error('no PDF converter found (install poppler: brew install poppler)');
}

let failed = 0;
for (const d of list) {
  const out = join(outDir, `${d.id}.png`);
  if (existsSync(out)) continue;
  const tmp = mkdtempSync(join(tmpdir(), 'drw-'));
  try {
    const res = await fetch(BASE + d.pdf, { signal: AbortSignal.timeout(45000) });
    if (!res.ok) throw new Error(`download failed (${res.status})`);
    const pdf = join(tmp, 'in.pdf');
    writeFileSync(pdf, Buffer.from(await res.arrayBuffer()));
    const how = toPng(pdf, out, tmp);
    console.log(`drawings: ${d.id}.png via ${how}`);
  } catch (e) {
    failed++; console.log(`drawings: skipped ${d.id}: ${e.message}`);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}
if (failed) console.log('drawings: some drawings were skipped, the homepage will show its illustrative sheet for them. Run `npm run drawings` to retry.');
