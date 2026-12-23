// Draws the logo files from the real letterforms, so they never depend on a font being installed.
// Usage: node scripts/brand.mjs <folder with cg500.ttf and cgi.ttf>
import opentype from 'opentype.js';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const dir = process.argv[2] || 'fonts';
const load = f => { const b = readFileSync(`${dir}/${f}`); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const R = load('cg500.ttf'), I = load('cgi.ttf');
const W = '#70283D', G = '#B49356', C = '#F5EFE6';

function line(font, text, size, track) {
  let x = 0, d = '';
  const s = size / font.unitsPerEm;
  const gs = font.stringToGlyphs(text);
  gs.forEach((g, i) => {
    d += g.getPath(x, 0, size).toPathData(2);
    x += g.advanceWidth * s + track;
    if (gs[i + 1]) x += font.getKerningValue(g, gs[i + 1]) * s;
  });
  return { d, w: x - track };
}
const put = (l, x, y, fill) => `<path transform="translate(${x.toFixed(2)} ${y})" fill="${fill}" d="${l.d}"/>`;
const svg = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${body}</svg>`;

// Primary logo: FAVOUR carries the weight, a gold margin rule stands beside it.
function primary(ink, rule) {
  const f = line(R, 'FAVOUR', 190, 12), t = line(R, 'THE', 44, 14), j = line(R, 'JOURNAL', 90, 0);
  const x0 = 46;
  const jt = line(R, 'JOURNAL', 90, (f.w - j.w) / 6);
  return svg(Math.ceil(f.w + x0 + 14), 318,
    `<path d="M10 6V312" stroke="${rule}" stroke-width="2.5"/>` + put(t, x0 + 4, 40, ink) + put(f, x0, 190, ink) + put(jt, x0 + 2, 288, ink), 'The Favour Journal');
}
// One-line signature for the site header and article pages.
function signature(ink, rule) {
  const l = line(R, 'THE FAVOUR JOURNAL', 40, 4.5);
  return svg(Math.ceil(l.w + 24), 44, `<path d="M3 4V40" stroke="${rule}" stroke-width="1.6"/>` + put(l, 20, 35, ink), 'The Favour Journal');
}
// FJ: the two letters share the gold margin between them.
function monogram(ink, rule, bg, pad = 0) {
  const f = line(R, 'F', 300, 0), j = line(R, 'J', 300, 0);
  const body = put(f, 62, 292, ink) + `<path d="M246 62V338" stroke="${rule}" stroke-width="7"/>` + put(j, 268, 292, ink);
  return svg(400, 400, (bg ? `<rect width="400" height="400" fill="${bg}"/>` : '') + `<g transform="translate(${200} 200) scale(${1 - pad}) translate(-218 -196)">${body}</g>`, 'FJ, The Favour Journal');
}
function byline(ink) {
  const l = line(I, 'Favour Oshodin', 80, 0);
  return svg(Math.ceil(l.w + 16), 104, put(l, 6, 70, ink), 'Favour Oshodin');
}
mkdirSync('public/brand', { recursive: true });
const out = {
  'logo-burgundy': primary(W, G), 'logo-cream': primary(C, G),
  'signature-burgundy': signature(W, G), 'signature-cream': signature(C, G),
  'monogram-burgundy': monogram(W, G), 'monogram-cream': monogram(C, G),
  'social-profile': monogram(C, G, W, .2), favicon: monogram(C, G, W, .02), 'favour-byline': byline(W),
};
for (const [n, s] of Object.entries(out)) writeFileSync(`public/brand/${n}.svg`, s);
