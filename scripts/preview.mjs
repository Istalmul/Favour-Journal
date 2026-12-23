// Packs the public pages into one self-contained file for reviewing, with drafts showing. Usage: node scripts/preview.mjs out.html
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createApp } from '../lib/app.mjs';
import { fileStore, Journal } from '../lib/store.mjs';
import { CATEGORIES, SERIES } from '../lib/content.mjs';
import { posts } from '../lib/seed.mjs';
const app = createApp({ journal: new Journal(fileStore(mkdtempSync(tmpdir() + '/tfj-'))), env: { ADMIN_PASSWORD: 'x' } }), O = 'https://preview.local';
const cookie = (await app(new Request(O + '/desk/login', { method: 'POST', body: 'password=x' }))).headers.get('set-cookie').split(';')[0];
const routes = { '/': 'home', '/journal': 'journal', '/categories': 'categories', '/notes': 'notes', '/about': 'about', '/contact': 'contact', '/subscribe': 'subscribe', '/privacy': 'privacy' };
for (const c of CATEGORIES) routes[`/categories/${c.slug}`] = c.slug;
for (const c of SERIES) routes[`/series/${c.slug}`] = `series-${c.slug}`;
for (const p of posts.filter(p => p.body)) routes[`/${p.type === 'note' ? 'notes' : 'journal'}/${p.slug}`] = `read-${p.slug}`;
const link = h => h.replace(/href="(\/[^"]*)"/g, (m, u) => { const [p, q] = u.split('?q='); return routes[p] ? `href="#${routes[p]}"${q ? ` data-q="${decodeURIComponent(q)}"` : ''}` : m; }).replace(/<a href="\/feed.xml">.*?<\/a>/, '').replaceAll(O + '/', 'https://thefavourjournal.example/');
// The menu code comes from the site itself, so the preview behaves the same way.
const dropdown = readFileSync('public/site.js', 'utf8').match(/for \(const d of[\s\S]*?\n}\n/)[0];
let shell, out = '', i = 0;
for (const [path, id] of Object.entries(routes)) {
  const t = await (await app(new Request(O + path, { headers: { cookie } }))).text();
  shell ??= t;
  const title = t.match(/<title>(.*?)<\/title>/)[1], n = i++;
  const main = t.match(/<main id="main">([\s\S]*)<\/main>/)[1].replace(/(id|for)="(q|nohits|[a-z]+-(?:email|name|topic|msg))"/g, `$1="$2-${n}"`);
  out += `<div class="view" data-view="${id}" data-title="${title}"${n ? ' hidden' : ''}>${link(main)}</div>`;
}
const header = link(shell.match(/<header class="top">[\s\S]*?<\/header>/)[0]).replace(' aria-current="page"', ''), footer = link(shell.match(/<footer>[\s\S]*<\/footer>/)[0]);
writeFileSync(process.argv[2] || 'preview.html', `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Favour Journal</title>
<meta name="claude:search" content="A preview of The Favour Journal, a personal blog and editorial site by Favour Oshodin. Browse the front page, essays, marginal notes, six subjects, about, contact and subscribe pages, and search the essays. Cream, burgundy and gold, with illustrated scenes and notes set in the margin.">
${shell.match(/<link rel="stylesheet" href="https:[^>]+>/)[0]}<style>${readFileSync('public/styles.css', 'utf8')}</style></head><body>
<p class="signed">This is a preview. The articles are drafts for Favour to edit, and the forms do not send anything yet.</p>
${header}<main id="main">${out.replace(/(src|poster)="\/(pictures\/[\w-]+\.jpg)"/g, (m, k, f) => `${k}="data:image/jpeg;base64,${readFileSync(`public/${f}`, 'base64')}"`)}</main>${footer}
<script>{
document.documentElement.classList.add('js');
const nav=document.getElementById('nav'),burger=document.querySelector('.burger'),views=[...document.querySelectorAll('.view')];
const shut=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')};
burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));
const show=first=>{const id=location.hash.slice(1),v=views.find(x=>x.dataset.view===id)||views[0];views.forEach(x=>x.hidden=x!==v);shut();
document.querySelectorAll('.top a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+v.dataset.view&&!a.classList.contains('mark')));
if(!first){scrollTo(0,0);self.journalReveal?.(v)}};
addEventListener('hashchange',()=>show());show(true);
const j=document.querySelector('[data-view=journal]'),q=j.querySelector('input[type=search]'),none=j.querySelector('.none');
const find=()=>{const w=q.value.toLowerCase().split(/\\s+/).filter(Boolean);let n=0;j.querySelectorAll('[data-find]').forEach(c=>{const text=c.dataset.find+' '+(document.querySelector('[data-view="'+c.querySelector('h3 a').getAttribute('href').slice(1)+'"]')?.textContent.toLowerCase()||'');c.hidden=!w.every(x=>text.includes(x));n+=!c.hidden});none.hidden=n>0;none.textContent='Nothing yet for that. Try a different word, or browse by subject above.'};
q.addEventListener('input',find);
document.addEventListener('click',async e=>{const t=e.target.closest('[data-q]');if(t||e.target.closest('.top a[href="#journal"]')){q.value=t?t.dataset.q:'';find()}
const c=e.target.closest('[data-copy]');if(c){try{await navigator.clipboard.writeText(c.dataset.copy);c.textContent='Link copied'}catch{c.textContent='Copying is not available here'}}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.matches('.find'))return find();const s=e.target.querySelector('.say');if(s)s.textContent='This is only a preview, so nothing was sent. On the finished site this form works.'});
}</script>
<script>${readFileSync('node_modules/lenis/dist/lenis.min.js', 'utf8').replace(/\/\/# source.*$/m, '')}</script><script>{${dropdown}}</script><script>{${readFileSync('public/motion.js', 'utf8')}}</script>
<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener('DOMContentLoaded',r)).then(()=>document.querySelectorAll('input,textarea,select').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(['',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,''].join().replace(/[A-Z]+/g,c=>' '+c)))was[e.id]=v(e)}));let n=0;for(const x of['keydown','pointerdown'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener('input',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of['input','change'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script></body></html>`);
