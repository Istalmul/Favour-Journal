// Turns a video into the front page film: one file of still frames that the page steps through as it is scrolled.
// Seeking inside a real video stutters on many phones, so the page draws these frames instead.
// Usage: node scripts/film.mjs video.mp4 (needs ffmpeg). Layout: frame count, then each frame's size, then the frames, all sizes as 32-bit little-endian.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
const dir = mkdtempSync(tmpdir() + '/film-'), run = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', process.argv[2], ...a]);
run('-vf', 'scale=720:-2', '-c:v', 'libwebp', '-quality', '50', '-compression_level', '6', `${dir}/%04d.webp`);
run('-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '3', 'public/pictures/front-page-film.jpg');
const frames = readdirSync(dir).sort().map(f => readFileSync(`${dir}/${f}`)), head = Buffer.alloc(4 + frames.length * 4);
head.writeUInt32LE(frames.length); frames.forEach((f, i) => head.writeUInt32LE(f.length, 4 + i * 4));
writeFileSync('public/pictures/front-page-film.bin', Buffer.concat([head, ...frames]));
rmSync(dir, { recursive: true });
console.log(`${frames.length} frames, ${Math.round((head.length + frames.reduce((n, f) => n + f.length, 0)) / 1024)} KB`);
