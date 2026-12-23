// The way in on Cloudflare. Files in public/ are answered before this runs.
import { createApp } from './lib/app.mjs';
import { cloudStore, Journal } from './lib/store.mjs';
// The three addresses strangers can send things to, each limited to 20 posts a minute per visitor.
const LIMITED = ['/desk/login', '/subscribe', '/contact'];
let app;
export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname.replace(/\/+$/, '');
    if (req.method === 'POST' && LIMITED.includes(path)) {
      const { success } = await env.POSTS.limit({ key: `${path} ${req.headers.get('cf-connecting-ip')}` });
      const message = 'That is a lot of tries in a short time. Please wait a minute and try again.';
      if (!success) return (req.headers.get('accept') || '').includes('json') ? Response.json({ message }, { status: 429 }) : new Response(message, { status: 429 });
    }
    app ??= createApp({ journal: new Journal(cloudStore(env.DB, env.PICTURES)), env });
    return app(req);
  },
};
