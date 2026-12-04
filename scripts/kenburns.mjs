// Cinematic reel from painted stills: slow push/pan on each image, crossfades, chunked captions, vignette.
// node scripts/kenburns.mjs <spec.json>
// spec: { out, words:"reels/x/words.json" ([[word,start,end],...]), title, shots:[{img, dur, move:"in"|"out"|"left"|"right"|"up"}] }
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
const S = JSON.parse(readFileSync(process.argv[2], 'utf8')), FPS = 30, WD = new Function('return ' + readFileSync(S.words, 'utf8'))(), X = 0.6, tmp = join(dirname(S.out), '.kb');
mkdirSync(tmp, { recursive: true });
const FONT = S.font || 'assets/fonts/Cinzel-700.woff', CAPY = S.capY || 1290;
const cueT = (q) => { const k = q.toLowerCase().split(/\s+/); for (let i = 0; i < WD.length; i++) if (k.every((x, j) => (WD[i + j]?.[0] || '').toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(x.replace(/[^a-z0-9']/g, '')))) return WD[i][1]; throw new Error('cue not found: ' + q); };
if (S.shots[0].cue !== undefined) { const st = S.shots.map((s, i) => (i ? cueT(s.cue) - 0.15 : 0)); S.shots.forEach((s, i) => { s.dur = +((i < st.length - 1 ? st[i + 1] : WD[WD.length - 1][2] + (S.tail ?? 1.8)) - st[i]).toFixed(2); }); }
const args = ['-y', '-v', 'error'], f = [];
S.shots.forEach((s, i) => {
  const d = s.dur + (i < S.shots.length - 1 ? X : 0), N = Math.round(d * FPS);
  args.push('-loop', '1', '-t', String(d), '-i', s.img);
  // landscape paintings: fill the frame's height (a touch over), then pan sideways across them
  const p = s.move === 'left' ? `(1-t/${d})` : s.move === 'center' ? '0.5' : `(t/${d})`, a = s.from ?? 0.15, b = s.to ?? 0.85;
  f.push(`[${i}:v]scale=-2:2050:flags=lanczos,unsharp=5:5:0.7,crop=1080:1920:x='(iw-ow)*(${a}+(${b}-${a})*${p})':y='(ih-oh)/2',fps=${FPS},setsar=1[v${i}]`);
});
let last = 'v0', t = 0;
for (let i = 1; i < S.shots.length; i++) { t += S.shots[i - 1].dur; f.push(`[${last}][v${i}]xfade=transition=fade:duration=${X}:offset=${t.toFixed(2)}[x${i}]`); last = 'x' + i; }
// captions: chunks of up to three words, broken at punctuation, shown while spoken
const Wd = new Function('return ' + readFileSync(S.words, 'utf8'))(), ch = []; let cur = [];
Wd.forEach((w) => { cur.push(w); if (/[.,:;!?]$/.test(w[0]) || cur.length === 3) { ch.push(cur); cur = []; } }); if (cur.length) ch.push(cur);
let vf = `[${last}]vignette=PI/4.5,eq=saturation=1.08`;
ch.forEach((c, i) => {
  const a = c[0][1] - 0.05, b = i < ch.length - 1 ? ch[i + 1][0][1] - 0.05 : c[c.length - 1][2] + 0.6, file = join(tmp, `c${i}.txt`);
  writeFileSync(file, c.map((w) => w[0]).join(' '));
  vf += `,drawtext=fontfile=${FONT}:textfile=${file}:fontsize=72:fontcolor=0xF6E7C1:borderw=7:bordercolor=0x1A1208@0.9:shadowcolor=black@0.6:shadowx=0:shadowy=5:x=(w-tw)/2:y=${CAPY}:enable='between(t,${a.toFixed(2)},${b.toFixed(2)})'`;
});
if (S.title) { const tf = join(tmp, 'title.txt'); writeFileSync(tf, S.title); vf += `,drawtext=fontfile=${FONT}:textfile=${tf}:fontsize=150:fontcolor=0xF2C46D:borderw=10:bordercolor=black@0.7:x=(w-tw)/2:y=300:alpha='if(lt(t,0.2),t/0.2,if(lt(t,2.6),1,max(0,(3.2-t)/0.6)))':enable='lt(t,3.2)'`; }
// optional per-shot labels (a year, a place), centred above the captions, fading in and out with the shot
let st0 = 0; S.shots.forEach((s, i) => { if (s.label) { const lf = join(tmp, `l${i}.txt`); writeFileSync(lf, s.label); const a = st0 + 0.2, b = st0 + s.dur - 0.1; vf += `,drawtext=fontfile=${FONT}:textfile=${lf}:fontsize=${S.labelSize || 130}:fontcolor=0xF2C46D:borderw=8:bordercolor=0x1A1208@0.85:shadowcolor=black@0.6:shadowy=6:x=(w-tw)/2:y=${S.labelY || 1120}:alpha='min(1,min((t-${a})/0.5,(${b}-t)/0.5))':enable='between(t,${a.toFixed(2)},${b.toFixed(2)})'`; } st0 += s.dur; });
f.push(vf + ',format=yuv420p[v]');
args.push('-filter_complex', f.join(';'), '-map', '[v]', '-r', String(FPS), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', S.out);
const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
process.exit(r.status ?? 1);
