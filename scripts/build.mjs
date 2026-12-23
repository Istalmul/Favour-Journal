// Copies the editor and the smooth scrolling library into the site and turns the logo files into a module the pages can use inline.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
mkdirSync('public/vendor', { recursive: true });
for (const f of ['quill.js', 'quill.snow.css']) cpSync(`node_modules/quill/dist/${f}`, `public/vendor/${f}`);
cpSync('node_modules/lenis/dist/lenis.min.js', 'public/vendor/lenis.js');
const g = n => readFileSync(`public/brand/${n}.svg`, 'utf8').replace(/#70283D/g, 'currentColor');
writeFileSync('lib/brand-inline.mjs', `// Made by scripts/build.mjs from public/brand. Do not edit.\nexport default ${JSON.stringify({ signature: g('signature-burgundy'), logo: g('logo-burgundy'), byline: g('favour-byline').replace('<svg ', '<svg class="byline" ') })};\n`);
