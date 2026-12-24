import { SITE, CATEGORIES, SERIES, KINDS, cat, ser } from './content.mjs';
import { plate } from './plates.mjs';
import brand from './brand-inline.mjs';
import icons from './icons.mjs';

// The typefaces, shared by the site and the writing desk. styles.css says where each one is used.
export const FONTS = 'https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Libre+Caslon+Display&family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&display=swap';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const plain = h => String(h || '').replace(/<\/(p|h2|h3|li|blockquote|aside)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const minutes = p => Math.max(1, Math.round(plain(p.body).split(' ').length / 220));
const day = d => d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Lagos' }) : '';
const url = p => `/${p.type === 'note' ? 'notes' : 'journal'}/${p.slug}`;
const draft = p => p.status === 'draft' ? '<span class="draft">Draft</span>' : '';
const art = (p, deco = true) => p.cover ? `<img src="${esc(p.cover)}" alt="${deco ? '' : esc(p.coverAlt)}" loading="lazy">` : plate(p.category, true);
const meta = p => `<p class="meta"><a href="/categories/${p.category}">${esc(cat(p.category)?.name)}</a><span>${minutes(p)} min read</span>${draft(p)}</p>`;

const NAV = [['/journal', 'Journal'], ['/categories', 'Categories'], ['/notes', 'Marginal notes'], ['/about', 'About Favour'], ['/contact', 'Contact']];

// Categories opens a menu of the six subjects. Without JavaScript the button is hidden and the link still works.
const navLink = (h, l, on) => `<a href="${h}"${on(h) ? ' aria-current="page"' : ''}>${l}</a>`;
const drop = on => `<div class="drop">${navLink('/categories', 'Categories', on)}<button type="button" class="chev" aria-expanded="false" aria-controls="subjects-menu" aria-label="Show the six subjects"><svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button><div class="menu" id="subjects-menu"><div>${CATEGORIES.map(c => navLink(`/categories/${c.slug}`, esc(c.name), on)).join('')}</div></div></div>`;

export function layout({ title, desc, path = '/', main, settings = {}, origin = '', head = '', signedIn = false, image }) {
  const t = title ? `${title} | ${SITE.name}` : `${SITE.name}, by ${SITE.founder}`;
  const d = desc || SITE.description, on = h => path === h || path.startsWith(h + '/');
  return `<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)}</title><meta name="description" content="${esc(d)}">
${settings.live ? '' : '<meta name="robots" content="noindex">'}
<link rel="canonical" href="${esc(origin + path)}"><meta name="color-scheme" content="only light"><meta name="theme-color" content="#F5EFE6">
<meta property="og:site_name" content="${SITE.name}"><meta property="og:title" content="${esc(title || SITE.name)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${esc(origin + path)}"><meta property="og:image" content="${esc(origin + (image || '/brand/share.jpg'))}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/brand/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/brand/icon-180.png"><link rel="alternate" type="application/rss+xml" title="${SITE.name}" href="/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="/styles.css">${head}
</head><body><a class="skip" href="#main">Skip to the writing</a>
${signedIn ? '<p class="signed">You are signed in, so drafts are showing. <a href="/desk">Open the writing desk</a></p>' : ''}
<header class="top"><a class="mark" href="/" aria-label="${SITE.name}, home">${brand.signature}</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${NAV.map(([h, l]) => h === '/categories' ? drop(on) : navLink(h, l, on)).join('')}<a class="btn" href="/subscribe">Subscribe</a></nav></header>
<main id="main">${main}</main>${footer(settings)}<script src="/site.js" defer></script><script src="/vendor/lenis.js" defer></script><script src="/motion.js" defer></script>
${settings.goatcounter ? `<script data-goatcounter="https://${esc(settings.goatcounter)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>` : ''}</body></html>`;
}
// Instagram and TikTok links carry the account name, so two accounts on one service can be told apart.
const handle = u => { const h = u.split(/[?#]/)[0].split('/')[3]?.replace(/^@/, ''); return h && `@${esc(h)}`; };
const social = (app, name, u, at) => `<a href="${esc(u)}" rel="me noopener">${icons[app]}${at ? `<span class="unseen">${name} </span><span class="at">${at}</span>` : `<span>${name}</span>`}</a>`;
const socials = s => [['instagram', 'instagram', 'Instagram', true], ['instagram2', 'instagram', 'Instagram', true], ['tiktok', 'tiktok', 'TikTok', true], ['linkedin', 'linkedin', 'LinkedIn'], ['whatsapp', 'whatsapp', 'WhatsApp']]
  .filter(([k]) => s[k]).map(([k, app, name, named]) => social(app, name, s[k], named && handle(s[k]))).join('');
const footer = s => `<footer><div class="wide foot"><div>${brand.logo}<p>${SITE.line}</p></div>
<nav aria-label="Subjects"><h2>Subjects</h2>${CATEGORIES.map(c => `<a href="/categories/${c.slug}">${esc(c.name)}</a>`).join('')}</nav>
<nav aria-label="The journal"><h2>The journal</h2>${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}<a href="/subscribe">Subscribe</a></nav>
<nav aria-label="Elsewhere"><h2>Elsewhere</h2>${socials(s)}<a href="/feed.xml">RSS feed</a><a href="/privacy">Privacy</a></nav>
<p class="legal">Written and edited by ${SITE.founder}. Words and pictures © ${new Date().getFullYear()} ${SITE.founder}.</p></div></footer>`;

const card = p => `<article class="card" data-find="${esc([p.title, p.dek, cat(p.category)?.name, ser(p.series)?.name, ...p.tags].join(' ').toLowerCase())}" data-cat="${p.category}"><a class="pic" href="${url(p)}" tabindex="-1" aria-hidden="true">${art(p)}</a>${meta(p)}<h3><a href="${url(p)}">${esc(p.title)}</a></h3><p>${esc(p.dek)}</p></article>`;
const noteCard = p => `<article class="note" data-find="${esc([p.title, plain(p.body)].join(' ').toLowerCase())}"><h3><a href="${url(p)}">${esc(p.title)}</a></h3><p>${esc(plain(p.body).split(' ').slice(0, 34).join(' '))}…</p><p class="meta"><span>${esc(cat(p.category)?.name)}</span>${draft(p)}</p></article>`;
const signup = (id = 's') => `<form class="signup" action="/subscribe" method="post" data-live><label for="${id}-email">Your email address</label><div><input id="${id}-email" name="email" type="email" autocomplete="email" required placeholder="name@example.com"><button class="btn">Subscribe</button></div><p class="pot"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></p><p class="say" role="status"></p></form>`;
const letterBand = `<section class="band letters"><div class="wide"><div><h2>Stay a little curious.</h2><p>Letters from Favour brings you new essays, personal reflections, interesting observations and ideas worth exploring. Occasional notes, delivered straight to your inbox.</p></div>${signup('band')}</div></section>`;
const subjects = h => `<section class="band"><div class="wide"><h2>${h}</h2><div class="subjects">${CATEGORIES.map(c => `<a href="/categories/${c.slug}">${plate(c.slug, true)}<h3>${esc(c.name)}</h3><p>${esc(c.about)}</p></a>`).join('')}</div></div></section>`;

// A silent film that repeats, prepared with scripts/film.mjs.
const film = (name, alt) => `<video autoplay muted loop playsinline preload="auto" width="720" height="1280" poster="/pictures/${name}.jpg" role="img" aria-label="${esc(alt)}"><source src="/pictures/${name}.webm" type="video/webm"><source src="/pictures/${name}.mp4" type="video/mp4"></video>`;
export function home({ posts, welcome }) {
  const essays = posts.filter(p => p.type === 'essay'), notes = posts.filter(p => p.type === 'note').slice(0, 3);
  const lead = essays.find(p => p.featured) || essays[0], rest = essays.filter(p => p !== lead).slice(0, 2);
  return `<section class="hero"><div class="say-hi"><div class="big">${brand.logo}</div><h1>Life is worth thinking about.</h1><p>A space for stories, thoughts, lessons and perspectives that make us pause, reflect and grow. A personal journal by Favour Oshodin.</p><p><a class="btn" href="/journal">Explore the journal</a></p></div><div class="scene">${film('writing-desk', 'An open journal and a steaming cup of coffee on a wooden desk, before an arched window at sunset')}</div></section>
${lead ? `<section class="band"><div class="wide"><h2>Featured writing</h2><div class="featured"><article class="lead"><a class="pic" href="${url(lead)}" tabindex="-1" aria-hidden="true">${art(lead)}</a><div>${meta(lead)}<h3><a href="${url(lead)}">${esc(lead.title)}</a></h3><p>${esc(lead.dek)}</p></div></article>${rest.map(card).join('')}</div></div></section>` : ''}
<section class="band page"><div class="ruled"><p class="margin">A letter to begin with</p><div class="prose"><h2>${esc(welcome.title)}</h2>${welcome.body}<p class="sign">Welcome to my journal.</p>${brand.byline}</div></div></section>
${notes.length ? `<section class="band wine"><div class="wide"><h2>In the margins</h2><p class="intro">Short thoughts, observations and reflections.</p><div class="notes">${notes.map(noteCard).join('')}</div><p><a class="btn light" href="/notes">Read the marginal notes</a></p></div></section>` : ''}
${subjects('Explore by subject')}${letterBand}`;
}
const head = (h, p, extra = '') => `<header class="head wide"><h1>${esc(h)}</h1>${p ? `<p>${esc(p)}</p>` : ''}${extra}</header>`;
const none = t => `<p class="none">${t}</p>`;

export function journal({ posts, coming, q = '' }) {
  return head('The journal', 'Essays, features and reflections on the many dimensions of life.',
    `<form class="find" action="/journal" role="search"><label for="q">Search the journal</label><div><input id="q" name="q" type="search" value="${esc(q)}" placeholder="Try “identity” or “medicine”"><button class="btn">Search</button></div></form><p class="chips"><a href="/journal" aria-current="${q ? 'false' : 'page'}">Everything</a>${CATEGORIES.map(c => `<a href="/categories/${c.slug}">${esc(c.name)}</a>`).join('')}</p>`)
    + `<section class="band"><div class="wide">${q ? `<h2>${posts.length ? `${posts.length} ${posts.length === 1 ? 'piece' : 'pieces'} for “${esc(q)}”` : `Nothing yet for “${esc(q)}”`}</h2>` : ''}<div class="cards">${posts.map(p => p.type === 'note' ? noteCard(p) : card(p)).join('')}</div><p class="none" id="nohits"${posts.length ? ' hidden' : ''}>${q ? 'Try a different word, or browse by subject above.' : 'The first pieces are being written. Subscribe and you will hear when they arrive.'}</p></div></section>`
    + (coming.length && !q ? `<section class="band page"><div class="wide"><h2>Still being written</h2><ul class="coming">${coming.map(p => `<li>${esc(p.title)}<span>${esc(cat(p.category)?.name)}</span></li>`).join('')}</ul></div></section>` : '') + letterBand;
}
export const categories = () => head('Categories', 'Six subjects and seven recurring series. Begin wherever you are curious.') + subjects('Subjects')
  + `<section class="band page"><div class="wide"><h2>Series</h2><dl class="series">${SERIES.map(s => `<div><dt><a href="/series/${s.slug}">${esc(s.name)}</a></dt><dd>${esc(s.about)}</dd></div>`).join('')}</dl></div></section>`;
export const collection = ({ name, about, slug, posts }) => (cat(slug) ? `<div class="banner">${plate(slug, true)}</div>` : '') + head(name, about)
  + `<section class="band"><div class="wide">${posts.length ? `<div class="cards">${posts.map(p => p.type === 'note' ? noteCard(p) : card(p)).join('')}</div>` : none('Nothing has been published here yet. <a href="/journal">See everything in the journal</a>.')}</div></section>` + letterBand;
export const notesPage = ({ posts }) => head('Marginal notes', 'Short thoughts, observations and reflections. The things one writes at the edge of the page.')
  + `<section class="band wine"><div class="wide">${posts.length ? `<div class="notes">${posts.map(noteCard).join('')}</div>` : none('The first notes are on their way.')}</div></section>` + letterBand;

export function article({ p, more, origin }) {
  const k = KINDS[p.kind] || KINDS.personal, link = origin + url(p), s = ser(p.series), e = encodeURIComponent;
  return `<div class="progress" aria-hidden="true"></div><article class="piece ${p.type}"><header class="ruled"><div class="margin"><p>${esc(k[0])}</p>${s ? `<p><a href="/series/${s.slug}">${esc(s.name)}</a></p>` : ''}</div><div>${meta(p)}<h1>${esc(p.title)}</h1>${p.dek ? `<p class="dek">${esc(p.dek)}</p>` : ''}<p class="by">By ${esc(p.author)}${p.published ? `, <time datetime="${esc(p.published)}">${day(p.published)}</time>` : ''}</p></div></header>
${p.type === 'essay' || p.cover ? `<div class="cover">${art(p, false)}</div>` : ''}
<div class="prose ruled-body">${p.body}${k[1] ? `<p class="care">${k[1]}</p>` : ''}</div>
<div class="ruled"><div class="margin"></div><div class="after">${brand.byline}${p.tags.length ? `<p class="chips">${p.tags.map(t => `<a href="/journal?q=${e(t)}">${esc(t)}</a>`).join('')}</p>` : ''}
<p class="share"><span>Share this piece</span><a href="https://wa.me/?text=${e(p.title + ' ' + link)}" rel="noopener">WhatsApp</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=${e(link)}" rel="noopener">LinkedIn</a><button type="button" data-copy="${esc(link)}">Copy link</button></p></div></div></article>
${more.length ? `<section class="band"><div class="wide"><h2>Keep reading</h2><div class="cards">${more.map(card).join('')}</div></div></section>` : ''}${letterBand}`;
}
export const about = ({ page, settings }) => `<div class="aboutpage"><div class="scene portrait"><img src="${esc(settings.portrait || '/pictures/favour-oshodin.jpg')}" alt="Favour Oshodin"></div><div class="prose"><h1>${esc(page.title)}</h1>${page.body}<p class="sign">With warmth,</p>${brand.byline}</div></div>`
  + `<section class="band"><div class="wide prints">${[['in-purple', 1000, 1500, 'Favour in a purple and gold patterned dress, smiling with arms folded, in front of green leaves', 'In purple and gold'], ['in-theatre', 1200, 1500, 'Favour in scrubs, a cap and a face mask, standing in an operating theatre', 'In theatre'], ['at-ubth', 900, 1350, 'Favour in a white coat, smiling with eyes closed, outside the hospital', 'At the University of Benin Teaching Hospital']].map(([n, w, h, alt, c]) => `<figure><div class="print"><img src="/pictures/favour-${n}.jpg" width="${w}" height="${h}" alt="${alt}" loading="lazy"><figcaption>${c}</figcaption></div></figure>`).join('')}</div></section>`
  + `<section class="band wine"><div class="wide"><h2>What this journal holds on to</h2><dl class="series">${[['Authenticity', 'Writing honestly and remaining true to one’s voice.'], ['Curiosity', 'Staying willing to learn, question and explore.'], ['Growth', 'Embracing the continuous process of becoming.'], ['Integrity', 'Putting truth, accuracy and responsible expression first.'], ['Empathy', 'Recognising the experiences and perspectives of others.'], ['Excellence', 'Giving thought, effort and quality to every piece.'], ['Purpose', 'Using words and knowledge to contribute meaningfully.']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>` + letterBand;
export const text = ({ page }) => `<div class="ruled band"><div class="margin"></div><div class="prose"><h1>${esc(page.title)}</h1>${page.body}</div></div>`;
const TOPICS = ['Writing or editorial commission', 'Speaking engagement', 'Brand or editorial partnership', 'Guest writing', 'Interview or feature', 'Professional or advocacy collaboration', 'A letter from a reader'];
export const contact = ({ settings }) => `<div class="split band wide"><div class="scene hello">${film('say-hello', 'A black cat dozing on a windowsill at sunset, above a desk with a telephone, letters, an open journal and a small card that reads: Say hello or get in touch')}<div class="over"><h1>Say hello</h1><p class="dek">For commissions, speaking, partnerships, interviews and collaborations. Letters from readers are just as welcome.</p>${settings.email ? `<p>Email <a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a></p>` : ''}${socials(settings) ? `<p class="soc">${socials(settings)}</p>` : ''}</div></div>
<form class="stack" action="/contact" method="post" data-live><label for="c-name">Your name</label><input id="c-name" name="name" autocomplete="name" required maxlength="120"><label for="c-email">Your email address</label><input id="c-email" name="email" type="email" autocomplete="email" required><label for="c-topic">What is it about?</label><select id="c-topic" name="topic">${TOPICS.map(t => `<option>${t}</option>`).join('')}</select><label for="c-msg">Your message</label><textarea id="c-msg" name="message" rows="7" required maxlength="6000"></textarea><p class="pot"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></p><button class="btn">Send message</button><p class="say" role="status"></p></form></div>`;
export const subscribe = () => `<div class="aboutpage"><div class="scene">${plate('hero')}</div><div class="prose"><h1>Letters from Favour</h1><p class="dek">A little thought, a little perspective, a little something to carry with you.</p><p>Subscribe for new essays, personal reflections, interesting observations and ideas worth exploring. Letters are occasional, and you can unsubscribe from any of them.</p>${signup('page')}<p class="sign">Stay curious. Keep becoming.</p></div></div>`;
export const message = (h, p, form = '') => `<div class="ruled band msg"><div class="margin"></div><div class="prose"><h1>${esc(h)}</h1><p>${p}</p>${form}</div></div>`;
