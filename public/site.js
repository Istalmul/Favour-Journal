// Small helpers. Every page works without this file.
document.documentElement.classList.add('js');
document.querySelector('.burger')?.addEventListener('click', e => e.currentTarget.setAttribute('aria-expanded', document.getElementById('nav').classList.toggle('open')));
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Link copied'; } catch { b.textContent = b.dataset.copy; }
});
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
