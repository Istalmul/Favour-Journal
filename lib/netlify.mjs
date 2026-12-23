import { purgeCache } from '@netlify/functions';
import { createApp } from './app.mjs';
import { blobStore, Journal } from './store.mjs';
let app;
export default async req => {
  if (!app) {
    const env = Object.fromEntries(['ADMIN_PASSWORD', 'RESEND_API_KEY', 'MAIL_FROM', 'SITE_URL'].map(k => [k, Netlify.env.get(k)]));
    app = createApp({ journal: new Journal(await blobStore()), env, purge: () => purgeCache({ tags: ['journal'] }).catch(e => console.error('Cache was not cleared', e)) });
  }
  return app(req);
};
