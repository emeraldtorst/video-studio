// Estimate word timings from a voice file and its script, so no timings need typing.
// node scripts/autocap.mjs <voice.mp3> <script.txt> <out words.json>
// Finds the pauses with ffmpeg silencedetect, then spreads the words over the speaking time by length.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const [voice, script, out] = process.argv.slice(2);
const log = spawnSync('ffmpeg', ['-i', voice, '-af', 'silencedetect=noise=-35dB:d=0.25', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const dur = +(/Duration: (\d+):(\d+):([\d.]+)/.exec(log) || []).slice(1).reduce((a, v) => a * 60 + +v, 0);
const sil = [...log.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
const speech = []; let t = 0;
for (const [a, b] of sil) { if (a > t + 0.05) speech.push([t, a]); t = b; }
if (dur > t + 0.05) speech.push([t, dur]);
const total = speech.reduce((s, [a, b]) => s + b - a, 0);
const at = (x) => { for (const [a, b] of speech) { if (x <= b - a) return a + x; x -= b - a; } return dur; };
const words = readFileSync(script, 'utf8').trim().split(/\s+/), wt = words.map((w) => w.length + 2 + (/[.,!?…]$/.test(w) ? 3 : 0)), W = wt.reduce((a, b) => a + b, 0);
let c = 0;
const res = words.map((w, i) => { const a = at((c / W) * total); c += wt[i]; return [w, +a.toFixed(2), +at((c / W) * total).toFixed(2)]; });
writeFileSync(out, JSON.stringify(res));
console.log(words.length, 'words,', dur.toFixed(2), 's voice,', speech.length, 'speech runs');
