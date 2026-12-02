// Build a reel's film documents and smoke-test every scene, in one step.
// node scripts/build-reel.mjs reels/<name> <out-dir>
// reels/<name>/reel.json: { kit, title, look, palette:[ground,main,second,accent], fonts, enter, scenes:[[id, dur, name, desc], ...] }
// plus scenes.src.js (one "//@scene id" block per scene), words.js (W.WORDS), score.js, and optional shared.js.
// shared.js = kits/core/*.js + kits/<kit>/data.js (if any) + kits/<kit>/kit.js + the reel's words.js and shared.js.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const [dir, out] = process.argv.slice(2);
const R = JSON.parse(readFileSync(join(dir, 'reel.json'), 'utf8')), K = join('kits', R.kit), rd = (f) => readFileSync(f, 'utf8');
const shared = [...readdirSync('kits/core').filter((f) => f.endsWith('.js')).sort().map((f) => rd(join('kits/core', f))),
  ...[join(K, 'data.js'), join(K, 'kit.js'), join(dir, 'words.js'), join(dir, 'shared.js')].filter(existsSync).map(rd)].join('\n');
const blocks = Object.fromEntries(rd(join(dir, 'scenes.src.js')).split('//@scene ').slice(1).map((b) => [b.split('\n')[0].trim(), b.slice(b.indexOf('\n') + 1)]));
const P = R.palette, scenes = { v: 1, stage: 'final', lang: 'en', look: R.look, palettes: [P], theirs: 0, width: 1080, height: 1920, fps: 60, background: P[0], fonts: R.fonts,
  scenes: R.scenes.map(([id, dur, name, desc], i) => ({ id, name, dur, desc, ...(i && R.enter ? { enter: R.enter } : {}) })) };
mkdirSync(join(out, 'modules'), { recursive: true });
const w = (n, kind, text) => writeFileSync(join(out, 'modules', n + '.json'), JSON.stringify({ kind, text }));
w('scenes.json', 'json', JSON.stringify(scenes)); w('base.css', 'css', rd(join(K, 'base.css'))); w('shared.js', 'js', shared); w('score.js', 'js', rd(join(dir, 'score.js')));
for (const [id] of R.scenes) { if (!blocks[id]) throw new Error('no //@scene ' + id); w('scene-' + id + '.js', 'js', blocks[id]); }
// smoke test: run each scene's init and a few renders against a stand-in DOM
const el = () => new Proxy({ style: {}, dataset: {}, textContent: '', innerHTML: '' }, { get: (o, k) => (k in o ? o[k] : k === 'querySelectorAll' ? () => [el(), el(), el()] : () => el()), set: (o, k, v) => ((o[k] = v), true) });
const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), id = (x) => x;
const kit = { rng: (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647), h: () => el(), css() {}, stage: el(), list: [], scene(i, d) { kit.list.push([i, d]); }, seg, eo: id, ei: id, eio: id, eob: id, spring: id, lerp: (a, b, p) => a + (b - a) * p, clamp01: id, count() {}, TextFx: { fadeFromRight() {} } };
globalThis.window = globalThis; globalThis.kit = kit;
new Function(shared)();
for (const [i] of R.scenes) new Function('kit', blocks[i])(kit);
let start = 0;
for (const [i, d] of kit.list) { const dur = R.scenes.find((s) => s[0] === i)[1]; d.init(kit); for (const t of [0, dur / 2, dur - 0.01]) d.render(t, { ...kit, start }); start += dur; }
new Function(rd(join(dir, 'score.js')));
console.log('built', R.scenes.length, 'scenes,', start.toFixed(2), 's,', Math.round(shared.length / 1024), 'KB shared ->', out);
