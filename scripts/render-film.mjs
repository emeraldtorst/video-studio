// Render a Motion film to a video file here, music included, with the player's own exporter (no browser upload needed).
// node scripts/render-film.mjs <player-dir> <store-dir> <out-file>
//   player-dir: index.html + artifact-type/app.js + artifact-type/app.css (Artifact read of the film)
//   store-dir:  modules/*.json as saved by ArtifactData list with out_dir
// The film's code is our own; the page still gets no network: only its three files are served.
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const [player, store, out] = process.argv.slice(2);
const O = 'https://motion-stills.invalid/';
const three = Object.fromEntries(['index.html', 'artifact-type/app.js', 'artifact-type/app.css'].map((f) => [f, readFileSync(join(player, f))]));
const md = join(store, 'modules');
const modules = readdirSync(md).filter((f) => f.endsWith('.json') && !f.startsWith('.') && f !== 'fetched-fonts.json.json').map((f) => { const d = JSON.parse(readFileSync(join(md, f), 'utf8')); return { name: f.replace(/\.json$/, ''), kind: d.kind, text: d.text }; });
const files = { title: 'film', script: 'window.CUT = kit.scenes();', modules, assets: [] };
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.route('**/*', (r) => {
  const u = r.request().url().split(/[?#]/)[0], f = Object.keys(three).find((k) => u === O + k);
  if (f) return r.fulfill({ contentType: { html: 'text/html', js: 'text/javascript', css: 'text/css' }[f.split('.').pop()], body: three[f] });
  return /^(data|blob):/.test(u) ? r.continue() : r.abort();
});
await page.goto(O + 'index.html#tools');
await page.waitForFunction(() => typeof window.__animation === 'object');
const res = await page.evaluate((f) => window.__animation.load(f), files);
if (res.error) { console.error('load failed:', String(res.error.message || res.error)); process.exit(1); }
const t0 = Date.now();
const x = await page.evaluate(() => window.__animation.exportFilm({ height: 1920, fps: 30, title: 'film' }));
if (x.error) { console.error('export failed:', x.error); process.exit(1); }
console.log(JSON.stringify({ bytes: x.bytes, mime: x.mime, format: x.plan?.format?.label, seconds: Math.round((Date.now() - t0) / 1000) }));
const parts = [], N = 4 << 20;
for (let o = 0; o < x.bytes; o += N) parts.push(Buffer.from(await page.evaluate(([b, o2, n]) => window.__animation.read(b, o2, n), [x.blob, o, N]), 'base64'));
writeFileSync(out, Buffer.concat(parts));
for (const l of await page.evaluate(() => window.__animation.consoleLog())) if (l.level !== 'log') console.log('runner ' + l.level + ': ' + String(l.text).slice(0, 300));
await browser.close();
