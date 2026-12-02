// Quick check of a reel's code without a browser: syntax, and that every drawing on W builds.
// node scripts/check.mjs kits/felt/shared.js reels/<name>/scene-*.js
import { readFileSync } from 'node:fs';
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const el = () => new Proxy({ style: {}, dataset: {} }, { get: (o, k) => (k in o ? o[k] : k === 'querySelectorAll' ? () => [] : () => el()) });
const kit = { rng, h: () => el(), css() {}, stage: el(), scenes: [], scene(id, def) { kit.scenes.push([id, def]); }, seg: (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), eo: (x) => x, ei: (x) => x, eio: (x) => x, eob: (x) => x, lerp: (a, b, p) => a + (b - a) * p, clamp01: (x) => x, TextFx: { fadeFromRight() {} }, count() {} };
globalThis.window = globalThis; globalThis.kit = kit;
for (const f of process.argv.slice(2)) { new Function('kit', readFileSync(f, 'utf8'))(kit); console.log('ok', f); }
const W = globalThis.W, n = (s) => (s.match(/<(path|circle|rect|ellipse)/g) || []).length;
for (const [id, def] of kit.scenes) { const m = []; const orig = W.view; W.view = (k, i, layers) => { m.push(...layers); return orig.call(W, k, i, layers); }; try { def.init(kit); } catch (e) { console.log('init', id, e.message); } W.view = orig; console.log(id, 'elements ~', m.reduce((a, s) => a + n(s), 0)); }
