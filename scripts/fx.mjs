// Add life to a painted video: drifting particles in two depth layers plus a slow warm light leak. No AI, pure ffmpeg.
// node scripts/fx.mjs <in.mp4> <out.mp4> <embers|dust|snow> [leak=0.35]
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
const [inp, out, kind = 'embers', leak = '0.35'] = process.argv.slice(2), tmp = '/tmp/fxtex';
mkdirSync(tmp, { recursive: true });
const run = (a) => { const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...a], { stdio: 'inherit' }); if (r.status) process.exit(r.status); };
const K = { embers: { c: '1:0.55:0.15', near: 0.9993, far: 0.9988, up: 1, sz: 3 }, dust: { c: '1:0.92:0.75', near: 0.9994, far: 0.9988, up: 0.25, sz: 2 }, snow: { c: '1:1:1', near: 0.9990, far: 0.9984, up: -1, sz: 4 } }[kind];
// particle textures, 1080 x 3840 so they can scroll and wrap; near = bigger, softer and fewer; far = small and many
const tex = (name, p, size, blur) => run(['-f', 'lavfi', '-i', `nullsrc=s=${1080 / size}x${3840 / size},geq=lum='if(gt(random(1),${p}),255,0)':cb=128:cr=128`, '-vf', `scale=1080:3840:flags=bicubic,gblur=sigma=${blur},curves=all='0/0 0.15/0.6 1/1',format=gray`, '-frames:v', '1', `${tmp}/${name}.png`]);
tex('near', K.near, K.sz, 2.2); tex('far', K.far, Math.max(1, K.sz - 1), 0.9);
// light leak: a big warm soft blob
run(['-f', 'lavfi', '-i', "nullsrc=s=540x960,format=rgb24,geq=r='255*exp(-((X-170)^2+(Y-260)^2)/26000)':g='150*exp(-((X-170)^2+(Y-260)^2)/30000)':b='40*exp(-((X-170)^2+(Y-260)^2)/34000)'", '-vf', 'scale=1620:2880,gblur=sigma=30', '-frames:v', '1', `${tmp}/leak.png`]);
const [r, g, b] = K.c.split(':');
const scroll = (sp, ph) => K.up > 0 ? `y='mod(${3840 - 1920}-${sp}*t+${ph},${3840 - 1920})'` : `y='mod(${sp}*t+${ph},${3840 - 1920})'`;
const f = [
  `[1:v]loop=-1:1,crop=1080:1920:x=0:${scroll(Math.abs(K.up) * 140 + 40, 0)},format=gbrp,colorchannelmixer=rr=${r}:gg=${g}:bb=${b}:rg=0:rb=0:gr=0:gb=0:br=0:bg=0[n]`,
  `[2:v]loop=-1:1,crop=1080:1920:x=0:${scroll(Math.abs(K.up) * 60 + 20, 600)},format=gbrp,colorchannelmixer=rr=${r * 0.8}:gg=${g * 0.8}:bb=${b * 0.8}:rg=0:rb=0:gr=0:gb=0:br=0:bg=0[fa]`,
  `[3:v]loop=-1:1,crop=1080:1920:x='270+250*sin(t*0.13)':y='480+200*cos(t*0.11)',format=gbrp[lk]`,
  `[0:v]format=gbrp[base]`,
  `[base][fa]blend=all_mode=screen:all_opacity=0.55[a1]`, `[a1][n]blend=all_mode=screen:all_opacity=0.85[a2]`,
  `[a2][lk]blend=all_mode=screen:all_opacity=${leak}[a3]`, `[a3]format=yuv420p[v]`,
].join(';');
const dur = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', inp], { encoding: 'utf8' }).stdout.trim();
run(['-i', inp, '-i', `${tmp}/near.png`, '-i', `${tmp}/far.png`, '-i', `${tmp}/leak.png`, '-filter_complex', f, '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', '18', '-c:a', 'copy', '-shortest', '-t', dur, out]);
