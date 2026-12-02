// 2.5D parallax shot: background moves slowly, the cut-out subject moves faster and pushes in.
// node scripts/parallax.mjs <bg.png> <subject-cutout.png> <seconds> <out.mp4> [x-fraction=0.12] [bgShift=50] [fgShift=200] [fgZoom=0.07]
import { spawnSync } from 'node:child_process';
const [bg, fg, sec, out, xf = '0.12', bs = '50', fs = '200', fz = '0.07'] = process.argv.slice(2), D = +sec, H = 2200;
const f = [
  `[0:v]scale=-2:${H}:flags=lanczos,gblur=sigma=1.2,crop=1080:1920:x='(iw-ow)*${xf}+${bs}*t/${D}':y='(ih-oh)/2',setsar=1[b]`,
  `[1:v]format=rgba,scale=w=-2:h='${H}*(1+${fz}*t/${D})':eval=frame:flags=lanczos,crop=1080:1920:x='(iw-ow)*${xf}+${fs}*t/${D}':y='(ih-oh)/2+${H}*${fz}*t/${D}*0.25',setsar=1[s]`,
  `[b][s]overlay=0:0:format=auto,unsharp=5:5:0.5,vignette=PI/4.5,noise=alls=5:allf=t,eq=saturation=1.08,format=yuv420p[v]`,
].join(';');
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-loop', '1', '-t', sec, '-i', bg, '-loop', '1', '-t', sec, '-i', fg, '-filter_complex', f, '-map', '[v]', '-r', '30', '-c:v', 'libx264', '-crf', '18', out], { stdio: 'inherit' });
process.exit(r.status ?? 1);
