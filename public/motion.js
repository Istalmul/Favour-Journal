// The moving parts. Every page reads and works without this file, and it steps back for people who ask for less motion.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;

// Smooth scrolling for a mouse wheel. Touch screens keep their own, which is already smooth.
const glide = !calm && self.Lenis ? new Lenis({ autoRaf: true, lerp: .12, prevent: el => el.id === 'nav' }) : null;

// Springs: values chase a target and keep their speed when the target changes, so they can be interrupted at any point.
const awake = new Set();
let last = 0;
function tick(now) {
  const dt = Math.min(.032, (now - last) / 1000 || .016) / 2; last = now;
  for (const s of awake) {
    let still = true;
    for (const k in s.to) {
      for (let i = 0; i < 2; i++) { s.v[k] += ((s.to[k] - s.at[k]) * s.stiff - s.v[k] * s.damp) * dt; s.at[k] += s.v[k] * dt; }
      if (Math.abs(s.to[k] - s.at[k]) > .01 || Math.abs(s.v[k]) > .05) still = false;
    }
    if (still) { Object.assign(s.at, s.to); awake.delete(s); }
    s.draw(s.at);
  }
  if (awake.size) requestAnimationFrame(tick); else last = 0;
}
const spring = (keys, draw, stiff = 180, damp = 20) => {
  const zero = () => Object.fromEntries(keys.map(k => [k, 0])), s = { at: zero(), to: zero(), v: zero(), draw, stiff, damp };
  s.go = to => { Object.assign(s.to, to); if (!awake.size) requestAnimationFrame(tick); awake.add(s); };
  s.jump = to => { Object.assign(s.at, to); Object.assign(s.to, to); s.draw(s.at); };
  return s;
};

// Scroll reveal. Only what is still below the screen is hidden, so nothing already visible can blink, and each piece arrives once.
// The tall top margin counts pieces that a quick jump has already passed.
const seen = new IntersectionObserver(entries => {
  const now = entries.filter(e => e.isIntersecting);
  now.forEach((e, i) => {
    seen.unobserve(e.target);
    const el = e.target;
    // Gaps shorten along a row, so it reads as one wave.
    el.style.setProperty('--d', `${[0, 70, 125, 165, 195, 220][Math.min(i, 5)]}ms`);
    el.classList.add('arrive'); el.classList.remove('wait');
    setTimeout(() => { el.classList.remove('arrive', 'unveil'); el.style.removeProperty('--d'); }, 1300);
  });
}, { rootMargin: '1000000px 0px -8% 0px' });
const UNVEIL = '.lead .pic,.cover';
function reveal(root = document) {
  for (const el of root.querySelectorAll('.band h2,.band .intro,.lead .pic,.lead>div,.cards>*,.featured>.card,.notes>*,.subjects>a,.series>div,.coming>li,.letters .signup,.cover,.band .ruled .margin,.after')) {
    if (el.classList.contains('wait') || !el.getClientRects().length || el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('wait'); if (el.matches(UNVEIL)) el.classList.add('unveil');
    seen.observe(el);
  }
}
reveal();
self.journalReveal = reveal;

// The header draws in after a short scroll, and a way back to the top appears after a long one.
const bar = document.querySelector('.top');
const up = document.createElement('button');
up.type = 'button'; up.className = 'totop'; up.setAttribute('aria-label', 'Back to the top');
up.innerHTML = '<svg viewBox="0 0 16 18" width="16" height="18" aria-hidden="true"><path d="M8 17V2M2 8l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
up.addEventListener('click', e => {
  if (glide && e.detail) glide.scrollTo(0, { duration: 1.1, easing: t => 1 - (1 - t) ** 4 }); else scrollTo(0, 0);
  if (!e.detail) document.querySelector('.mark').focus({ preventScroll: true });
});
document.body.append(up);
const opening = document.querySelector('.hero');
const place = () => { bar.classList.toggle('small', scrollY > 40); if (opening) document.body.classList.toggle('past', opening.getBoundingClientRect().bottom < bar.offsetHeight / 2); up.classList.toggle('on', scrollY > innerHeight * 1.2); };
addEventListener('scroll', place, { passive: true }); place();

// The stacked photos on the About page: a print settles back a little while the next one slides over it.
const prints = calm ? [] : [...document.querySelectorAll('.prints figure')];
if (prints.length) {
  const settle = () => {
    const boxes = prints.map(f => f.getBoundingClientRect());
    if (!boxes[0].height || boxes[0].top > innerHeight || boxes.at(-1).bottom < 0) return;
    prints.forEach((f, i) => { if (boxes[i + 1]) f.style.setProperty('--under', Math.max(0, Math.min(1, 1 - (boxes[i + 1].top - boxes[i].top) / boxes[i].height)).toFixed(3)); });
  };
  addEventListener('scroll', settle, { passive: true }); addEventListener('resize', settle); settle();
}

// The name on the front page film, drawn as a picture. Phones that force a dark theme turn burgundy lettering pink and its light into a smudge, but leave a canvas alone.
document.documentElement.classList.toggle('samsung', /SamsungBrowser/.test(navigator.userAgent));
const name = document.querySelector('.say-hi .big');
if (name && self.ResizeObserver) {
  const sheet = document.createElement('canvas'), pen = sheet.getContext('2d'), logo = name.querySelector('svg');
  sheet.setAttribute('role', 'img'); sheet.setAttribute('aria-label', logo.getAttribute('aria-label'));
  name.append(sheet);
  const GLOW = [[0, .92], [.5, .85], [.76, .44], [1, 0]];
  const ink = () => {
    const w = name.offsetWidth, h = name.offsetHeight, sharp = Math.min(3, devicePixelRatio || 1), css = getComputedStyle(name), left = parseFloat(css.paddingLeft), top = parseFloat(css.paddingTop);
    if (!w || !h) return;
    sheet.width = Math.round(w * sharp); sheet.height = Math.round(h * sharp);
    pen.setTransform(sheet.width / 2, 0, 0, sheet.height / 2, sheet.width / 2, sheet.height / 2);
    const light = pen.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [at, much] of GLOW) light.addColorStop(at, `rgba(250,236,224,${much})`);
    pen.fillStyle = light; pen.fillRect(-1, -1, 2, 2);
    const size = (w - left - parseFloat(css.paddingRight)) / logo.viewBox.baseVal.width * sharp;
    for (const p of logo.querySelectorAll('path')) {
      const look = getComputedStyle(p);
      const [x, y] = (p.getAttribute('transform')?.match(/-?[\d.]+/g) || [0, 0]).map(Number), shape = new Path2D(p.getAttribute('d')), rule = p.getAttribute('fill') !== 'currentColor';
      pen.setTransform(size, 0, 0, size, left * sharp + x * size, top * sharp + y * size);
      pen.lineJoin = 'round'; pen.lineWidth = rule ? 4 : parseFloat(look.strokeWidth); pen.strokeStyle = pen.fillStyle = rule ? '#b49356' : css.color;
      if (!rule) pen.fill(shape);
      pen.stroke(shape);
    }
    name.classList.add('inked');
  };
  new ResizeObserver(ink).observe(name);
}

// The films on the front page and the Contact page play by themselves. People who ask for less motion keep the still picture.
const film = document.querySelector('.scene video');
if (film && calm) { film.autoplay = false; film.pause(); film.load(); }
else if (film) {
  const play = () => film.play().catch(() => {});
  // Some browsers refuse a video that the server cannot send in pieces, so they get the whole file at once.
  const whole = async () => { film.src = URL.createObjectURL(await (await fetch(film.lastElementChild.src)).blob()); play(); };
  if (film.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) whole().catch(() => {});
  else film.lastElementChild.addEventListener('error', () => whole().catch(() => {}), { once: true });
  // A phone that saves battery may hold the film back until the page is touched.
  if (film.paused) { play(); addEventListener('pointerdown', () => { if (film.paused) play(); }, { once: true }); }
}

if (mouse) {
  // Spotlight: one light for each group. On the subject cards it is seen through every border; behind the notes it simply glows.
  for (const group of document.querySelectorAll('.subjects,.wine .notes')) {
    const lamps = [];
    const cards = group.matches('.subjects');
    for (const card of cards ? [...group.children] : [group]) for (const kind of cards ? ['wash', 'ring'] : ['wash']) {
      const lamp = document.createElement('span'), light = document.createElement('i');
      lamp.className = `lamp ${kind}`; lamp.setAttribute('aria-hidden', 'true'); lamp.append(light); card.append(lamp); lamps.push([lamp, light]);
    }
    let at, queued;
    group.addEventListener('pointermove', e => {
      at = e; group.classList.add('lamps');
      queued ||= requestAnimationFrame(() => {
        queued = 0;
        const boxes = lamps.map(([l]) => l.getBoundingClientRect());
        lamps.forEach(([, i], n) => { i.style.transform = `translate(${at.clientX - boxes[n].left}px,${at.clientY - boxes[n].top}px)`; });
      });
    });
    group.addEventListener('pointerleave', () => group.classList.remove('lamps'));
  }
}
if (mouse && !calm) {
  // Tilt: a card leans towards the pointer by a few degrees and settles back.
  for (const card of document.querySelectorAll('.subjects>a,.pic')) {
    const most = card.matches('.pic') ? 3.5 : 5;
    const lean = spring(['x', 'y'], p => { card.style.transform = p.x || p.y ? `perspective(900px) rotateX(${p.x.toFixed(2)}deg) rotateY(${p.y.toFixed(2)}deg)` : ''; }, 160, 18);
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      lean.go({ x: (.5 - (e.clientY - r.top) / r.height) * 2 * most, y: ((e.clientX - r.left) / r.width - .5) * 2 * most });
    });
    card.addEventListener('pointerleave', () => lean.go({ x: 0, y: 0 }));
  }

  // Magnetic buttons: the main invitation on each page is drawn to a pointer that comes close.
  const REACH = 70, magnets = [...document.querySelectorAll('.hero .btn,.letters .btn,.aboutpage .btn,.wine .btn')].map(el => {
    const s = spring(['x', 'y'], p => { el.style.transform = p.x || p.y ? `translate(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px)` : ''; }, 200, 17);
    return { el, s };
  });

  // The ring that travels with the pointer.
  const ring = document.createElement('div');
  ring.className = 'ring-cursor'; ring.setAttribute('aria-hidden', 'true'); ring.innerHTML = '<span><b>Read</b></span>';
  document.body.append(ring);
  const trail = spring(['x', 'y'], p => { ring.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0)`; }, 420, 38);
  let shown = false;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const t = e.target.closest ? e.target : document.body, typing = t.closest('input,textarea,select');
    if (shown) trail.go({ x: e.clientX, y: e.clientY }); else trail.jump({ x: e.clientX, y: e.clientY });
    shown = true;
    ring.classList.toggle('on', !typing);
    ring.classList.toggle('read', !!t.closest('.pic'));
    ring.classList.toggle('link', !!t.closest('a,button,label'));
    for (const { el, s } of magnets) {
      const r = el.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2 - s.at.x), y = e.clientY - (r.top + r.height / 2 - s.at.y);
      const near = r.width && Math.abs(x) < r.width / 2 + REACH && Math.abs(y) < r.height / 2 + REACH;
      if (near) s.go({ x: x * .22, y: y * .28 }); else if (s.to.x || s.to.y) s.go({ x: 0, y: 0 });
    }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { shown = false; ring.classList.remove('on'); for (const { s } of magnets) s.go({ x: 0, y: 0 }); });
  addEventListener('pointerdown', () => ring.classList.add('down'));
  addEventListener('pointerup', () => ring.classList.remove('down'));
}
