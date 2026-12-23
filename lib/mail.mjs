import { esc, plain } from './render.mjs';
import { SITE } from './content.mjs';
import { sign } from './auth.mjs';
export const canSend = env => !!(env.RESEND_API_KEY && env.MAIL_FROM);
export async function send(env, mails) {
  for (let i = 0; i < mails.length; i += 100) {
    const r = await fetch('https://api.resend.com/emails/batch', { method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify(mails.slice(i, i + 100).map(m => ({ from: env.MAIL_FROM, ...m }))) });
    if (!r.ok) throw new Error(`The email service answered ${r.status}: ${(await r.text()).slice(0, 200)}`);
  }
}
export const links = (secret, email, origin) => {
  const q = what => `e=${encodeURIComponent(email)}&t=${sign(secret, what + email)}`;
  return { confirm: `${origin}/letters/confirm?${q('confirm')}`, leave: `${origin}/letters/unsubscribe?${q('unsubscribe')}` };
};
const frame = (inner, foot) => `<div style="background:#F5EFE6;padding:32px 16px"><div style="max-width:560px;margin:auto;font:17px/1.7 Georgia,serif;color:#292525"><p style="font-size:20px;color:#70283D;border-left:2px solid #B49356;padding-left:14px">${SITE.name}</p>${inner}<p style="font:14px/1.6 Arial,sans-serif;color:#5c5250;margin-top:36px">${foot}</p></div></div>`;
const button = (h, t) => `<p><a href="${esc(h)}" style="display:inline-block;background:#70283D;color:#fff;padding:13px 24px;text-decoration:none;font:16px Arial,sans-serif">${t}</a></p>`;
export const confirmMail = (email, l) => ({ to: [email], subject: 'Please confirm your subscription to Letters from Favour',
  html: frame(`<p>Hello,</p><p>Someone, hopefully you, asked for Letters from Favour to be sent to this address. Please confirm that you would like them.</p>${button(l.confirm, 'Yes, send me the letters')}`, 'If this was not you, ignore this email and nothing will be sent.') });
export const letterMail = (email, p, link, l) => ({ to: [email], subject: p.title, headers: { 'List-Unsubscribe': `<${l.leave}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  html: frame(`<h1 style="font:500 30px/1.2 Georgia,serif;color:#70283D">${esc(p.title)}</h1>${p.dek ? `<p><em>${esc(p.dek)}</em></p>` : ''}<p>${esc(plain(p.body).split(' ').slice(0, 130).join(' '))}…</p>${button(link, 'Keep reading')}<p>With warmth,<br>Favour</p>`, `You are receiving this because you subscribed to Letters from Favour. <a href="${esc(l.leave)}">Unsubscribe</a>`) });
