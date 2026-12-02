// Mix a rendered film with its narration and sound effects into the final MP4.
// node scripts/mix-fx.mjs <video> <out.mp4> <music-volume> <file@seconds[@volume]>...
// Example: node scripts/mix-fx.mjs raw.mp4 out/x.mp4 0.5 audio/voice.mp3@0 audio/sfx-boom.mp3@0@0.8
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
const [video, out, music, ...cues] = process.argv.slice(2);
const args = ['-y', '-v', 'error', '-i', video], parts = ['[0:a]volume=' + music + '[a0]'], labels = ['[a0]'];
cues.forEach((c, i) => {
  const [file, at = '0', vol = '1'] = c.split('@'), ms = Math.round(+at * 1000);
  args.push('-i', file);
  parts.push('[' + (i + 1) + ':a]adelay=' + ms + '|' + ms + ',volume=' + vol + '[a' + (i + 1) + ']');
  labels.push('[a' + (i + 1) + ']');
});
parts.push(labels.join('') + 'amix=inputs=' + labels.length + ':duration=first:normalize=0,alimiter=limit=0.95[a]');
const vc = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name', '-of', 'csv=p=0', video]).stdout.toString().trim();
mkdirSync(dirname(out), { recursive: true });
args.push('-filter_complex', parts.join(';'), '-map', '0:v', '-map', '[a]', ...(vc === 'h264' ? ['-c:v', 'copy'] : ['-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p']), '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out);
const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
process.exit(r.status ?? 1);
