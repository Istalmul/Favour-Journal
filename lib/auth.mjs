import { createHmac, createHash, timingSafeEqual } from 'node:crypto';
const sha = s => createHash('sha256').update(String(s)).digest();
export const same = (a, b) => timingSafeEqual(sha(a), sha(b));
export const sign = (secret, text) => createHmac('sha256', secret).update(text).digest('base64url');
export const id = email => createHash('sha256').update(email).digest('hex').slice(0, 40);
const DAYS = 30;
// The password is part of the signature, so changing it signs every device out.
export const session = (secret, password) => { const until = Date.now() + DAYS * 864e5; return `${until}.${sign(secret + password, 'desk' + until)}`; };
export function valid(cookie, secret, password) {
  const [until, sig] = String(cookie || '').split('.');
  return !!(password && sig && +until > Date.now() && same(sig, sign(secret + password, 'desk' + until)));
}
export const cookie = (v, secure) => `tfj_desk=${v}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${v ? DAYS * 86400 : 0}${secure ? '; Secure' : ''}`;
