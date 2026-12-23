// Draws the logo files from the real letterforms, so they never depend on a font being installed.
// Usage: node scripts/brand.mjs <folder with the two font files named below>. FAVOUR is Libre Caslon Display, the byline is Newsreader Light Italic at its largest optical size.
import opentype from 'opentype.js';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const dir = process.argv[2] || 'fonts';
const load = f => { const b = readFileSync(`${dir}/${f}`); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const R = load('LibreCaslonDisplay-Regular.ttf'), I = load('NewsreaderDisplay-LightItalic.ttf');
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

// Primary logo: FAVOUR and JOURNAL are set tight and to one width, like a magazine cover, beside a gold margin rule.
function primary(ink, rule) {
  const x0 = 64, f = line(R, 'FAVOUR', 200, -5), t = line(R, 'THE', 50, 1);
  const size = 200 * f.w / line(R, 'JOURNAL', 200, -5).w, j = line(R, 'JOURNAL', size, -5 * size / 200);
  const base = 200 + 18 + Math.round(size * .72), foot = Math.ceil(base + size * .24); // room for the tail of the J
  return svg(Math.ceil(f.w + x0 + 14), foot,
    `<path d="M10 6V${foot - 4}" stroke="${rule}" stroke-width="2.5"/>` + put(t, x0 + 4, 42, ink) + put(f, x0, 200, ink) + put(j, x0, base, ink), 'The Favour Journal');
}
// One-line signature for the site header and article pages. The thin outline keeps the hairlines visible at this size.
function signature(ink, rule) {
  const l = line(R, 'THE FAVOUR JOURNAL', 44, .6);
  return svg(Math.ceil(l.w + 24), 44, `<path d="M3 4V40" stroke="${rule}" stroke-width="1.6"/><g stroke="${ink}" stroke-width=".5">` + put(l, 20, 37, ink) + '</g>', 'The Favour Journal');
}
// FJ: the two letters share the gold margin between them.
function monogram(ink, rule, bg, pad = 0) {
  const f = line(R, 'F', 300, 0), j = line(R, 'J', 300, 0);
  const body = put(f, 62, 292, ink) + `<path d="M246 62V338" stroke="${rule}" stroke-width="7"/>` + put(j, 284, 292, ink);
  return svg(400, 400, (bg ? `<rect width="400" height="400" fill="${bg}"/>` : '') + `<g transform="translate(${200} 200) scale(${1 - pad}) translate(-226 -196)">${body}</g>`, 'FJ, The Favour Journal');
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
