// Turns a video into the front page film: one file of still frames that the page steps through as it is scrolled.
// Seeking inside a real video stutters on many phones, so the page draws these frames instead.
// The end of the video melts into its beginning, so the film can go round and round with no visible cut.
// Usage: node scripts/film.mjs video.mp4 (needs ffmpeg). Layout: frame count, then each frame's size, then the frames, all sizes as 32-bit little-endian.
// Browsers keep the film for a day, so raise the ?v= number after front-page-film.bin in lib/render.mjs when it changes.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
const dir = mkdtempSync(tmpdir() + '/film-'), video = process.argv[2];
const probe = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-count_frames', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', video], { encoding: 'utf8' });
const all = parseInt(probe), melt = Math.round(all * .3), FPS = 24;
const cut = (a, b) => `trim=start_frame=${a}:end_frame=${b},setpts=N/${FPS}/TB,fps=${FPS},settb=1/${FPS}`;
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', video, '-filter_complex',
  `[0:v]scale=720:-2,setpts=N/${FPS}/TB,fps=${FPS},split=3[a][b][c];[a]${cut(melt, all - melt)}[body];[b]${cut(all - melt, all)}[end];[c]${cut(0, melt)}[start];[end][start]xfade=transition=fade:duration=${melt / FPS}:offset=0[seam];[body][seam]concat=n=2:v=1[film]`,
  '-map', '[film]', '-c:v', 'libwebp', '-quality', '55', '-compression_level', '6', `${dir}/%04d.webp`]);
const names = readdirSync(dir).sort(), frames = names.map(f => readFileSync(`${dir}/${f}`)), head = Buffer.alloc(4 + frames.length * 4);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${dir}/${names[0]}`, '-q:v', '3', 'public/pictures/front-page-film.jpg']);
head.writeUInt32LE(frames.length); frames.forEach((f, i) => head.writeUInt32LE(f.length, 4 + i * 4));
writeFileSync('public/pictures/front-page-film.bin', Buffer.concat([head, ...frames]));
if (process.argv[3]) for (const f of names) writeFileSync(`${process.argv[3]}/${f}`, readFileSync(`${dir}/${f}`));
rmSync(dir, { recursive: true });
console.log(`${frames.length} frames, ${Math.round((head.length + frames.reduce((n, f) => n + f.length, 0)) / 1024)} KB`);
