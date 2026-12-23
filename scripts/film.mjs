// Prepares a video for the front page or the Contact page: silent, light, and with its end melted into its beginning so it repeats with no visible cut.
// Usage: node scripts/film.mjs video.mp4 name [frames] (needs ffmpeg). Frames is how long the melt lasts, 30 unless told otherwise; keep it short when something near the end moves.
// Writes public/pictures/name.webm, .mp4 and .jpg.
// Browsers keep these files for a day, so give a new video a new name and change it in lib/render.mjs.
import { execFileSync } from 'node:child_process';
const [video, name, frames = 30] = process.argv.slice(2), out = `public/pictures/${name}`, FPS = 24;
const probe = (what, ...a) => parseInt(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v', ...a, '-show_entries', `stream=${what}`, '-of', 'csv=p=0', video], { encoding: 'utf8' }));
const all = probe('nb_read_frames', '-count_frames');
// Only a video that has to be enlarged is cleaned and sharpened.
const size = probe('width') < 720 ? 'hqdn3d=1.5:1.5:3:3,scale=720:-2:flags=lanczos,unsharp=5:5:0.6:5:5:0' : 'scale=720:-2:flags=lanczos';
const melt = Math.min(+frames, Math.round(all * .3));
const cut = (a, b) => `trim=start_frame=${a}:end_frame=${b},setpts=N/${FPS}/TB,fps=${FPS},settb=1/${FPS}`;
const film = `[0:v]setpts=N/${FPS}/TB,fps=${FPS},${size},split=3[a][b][c];[a]${cut(melt, all - melt)}[body];[b]${cut(all - melt, all)}[end];[c]${cut(0, melt)}[start];[end][start]xfade=transition=fade:duration=${melt / FPS}:offset=0[seam];[body][seam]concat=n=2:v=1,format=yuv420p[film]`;
const run = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', video, '-filter_complex', film, '-map', '[film]', '-an', '-map_metadata', '-1', ...a]);
run('-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-movflags', '+faststart', `${out}.mp4`);
run('-c:v', 'libvpx-vp9', '-crf', '35', '-b:v', '0', '-row-mt', '1', '-cpu-used', '3', `${out}.webm`);
run('-frames:v', '1', '-q:v', '3', `${out}.jpg`);
