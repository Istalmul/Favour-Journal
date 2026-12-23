// Small helpers. Every page works without this file.
document.documentElement.classList.add('js');
document.querySelector('.burger')?.addEventListener('click', e => e.currentTarget.setAttribute('aria-expanded', document.getElementById('nav').classList.toggle('open')));
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Link copied'; } catch { b.textContent = b.dataset.copy; }
});
// The Categories menu. It opens on hover with a mouse, and with the arrow button by touch or keyboard.
for (const d of document.querySelectorAll('.drop')) {
  const b = d.querySelector('.chev'), wide = matchMedia('(min-width:1021px)');
  let wait;
  const set = (open, instant = false) => { clearTimeout(wait); d.classList.toggle('instant', instant); d.classList.toggle('open', open); b.setAttribute('aria-expanded', open); };
  // A click with no pointer detail came from the keyboard, so the menu appears at once.
  b.addEventListener('click', e => set(e.detail && wide.matches && d.matches(':hover') && matchMedia('(hover:hover)').matches ? true : !d.classList.contains('open'), !e.detail));
  d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) set(true); });
  d.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && wide.matches) wait = setTimeout(set, 140, false); });
  d.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !d.contains(e.relatedTarget)) set(false, true); });
  document.addEventListener('pointerdown', e => { if (wide.matches && !d.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && d.classList.contains('open')) { if (d.contains(document.activeElement)) b.focus(); set(false, true); } });
}
for (const f of document.querySelectorAll('form[data-live]')) f.addEventListener('submit', async e => {
  e.preventDefault();
  const say = f.querySelector('.say'), btn = f.querySelector('button');
  btn.disabled = true;
  try {
    const r = await fetch(f.getAttribute('action'), { method: 'POST', headers: { accept: 'application/json' }, body: new URLSearchParams(new FormData(f)) });
    const d = await r.json();
    say.textContent = d.message; if (r.ok) f.reset();
  } catch { say.textContent = 'That did not go through. Please check your connection and try again.'; }
  btn.disabled = false;
});
