const Block = Quill.import('blots/block');
class Margin extends Block { static blotName = 'margin'; static tagName = 'ASIDE'; }
Quill.register(Margin);
let dirty = false;

// Phone photographs are large, so they are resized here before they are sent.
async function upload(file) {
  const img = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = Math.min(1, 1800 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .84));
  const r = await fetch('/desk/upload', { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: blob });
  const d = await r.json(); if (!r.ok) throw new Error(d.message); return d.url;
}
for (const box of document.querySelectorAll('.editor')) {
  const field = document.getElementById(box.dataset.for), form = box.closest('form');
  const q = new Quill(box, { theme: 'snow', formats: ['bold', 'italic', 'header', 'blockquote', 'margin', 'list', 'link', 'image'], modules: { toolbar: { container: [[{ header: [2, 3, false] }], ['bold', 'italic', 'link'], ['blockquote', 'margin'], [{ list: 'bullet' }, { list: 'ordered' }], ['image']], handlers: {
    margin(v) { this.quill.format('margin', v); },
    image() { const i = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*' }); i.onchange = async () => { try { const at = q.getSelection(true).index; q.insertEmbed(at, 'image', await upload(i.files[0]), 'user'); q.setSelection(at + 1); } catch (e) { q.insertText(q.getLength() - 1, `[The picture could not be added. ${e.message}]`); } }; i.click(); },
  } } } });
  const b = form.querySelector('.ql-margin'); b.textContent = 'Margin'; b.title = 'Set this paragraph in the margin';
  q.clipboard.dangerouslyPasteHTML(field.value, 'silent');
  q.root.setAttribute('aria-label', 'Your writing');
  const count = form.querySelector('#count'), tell = () => { if (count) { const n = q.getText().trim().split(/\s+/).filter(Boolean).length; count.textContent = `${n.toLocaleString()} ${n === 1 ? 'word' : 'words'}.`; } };
  tell(); q.on('text-change', () => { dirty = true; tell(); });
  form.addEventListener('submit', () => { field.value = q.getSemanticHTML(); });
}
for (const f of document.querySelectorAll('.write')) { f.addEventListener('input', () => { dirty = true; }); f.addEventListener('submit', () => { dirty = false; }); }
addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });
for (const box of document.querySelectorAll('.pick')) {
  const hidden = document.querySelector(`input[name="${box.dataset.for}"]`), input = box.querySelector('input'), clear = box.querySelector('[data-clear]');
  const show = u => { box.querySelector('img,p')?.remove(); hidden.value = u; dirty = true; clear.hidden = !u; if (u) box.prepend(Object.assign(new Image(), { src: u, alt: '' })); };
  input.onchange = async () => { try { show(await upload(input.files[0])); } catch (e) { show(''); box.prepend(Object.assign(document.createElement('p'), { textContent: `That picture could not be added. ${e.message}` })); } };
  clear.onclick = () => { show(''); input.value = ''; };
}
