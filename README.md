# The Favour Journal

A small website with its own private writing desk. No WordPress, no plugins to update.

## Run it on a computer
`npm install`, then `npm run dev`, then open http://localhost:8888. The desk is at `/desk` (password `desk` on your own computer only). `npm test` runs the checks.

## Put it online (Cloudflare)
The site is a Cloudflare Worker called `favour-journal`; `wrangler.jsonc` describes it. Connect this repository to it under Workers & Pages (Create application, then GitHub) and every change to the repository's default branch goes online by itself. Leave the build command empty and the deploy command as `npx wrangler deploy`.

Then add these under the Worker's Settings, Variables and Secrets, each as a **Secret**. They take effect straight away.

| Name | What it is |
| --- | --- |
| `ADMIN_PASSWORD` | Favour's password for the writing desk. Use a long one. Required. |
| `RESEND_API_KEY`, `MAIL_FROM` | Turn on newsletter email, through resend.com. `MAIL_FROM` looks like `Favour <letters@yourdomain>`, on a domain verified there. |
| `SITE_URL` | The final address, such as `https://yourdomain`, once there is one. |

`npm run cloud` runs the Cloudflare version on a computer, with its own empty database.

## Before launch
1. Read, edit and publish the drafts at `/desk`. Drafts are only visible while signed in.
2. In Settings, add the email address and LinkedIn link. The two Instagram accounts and TikTok are already there and can be changed. A picture added there replaces the portrait on the About page.
3. In Settings, tick the box that lets search engines list the journal. Until then it stays unlisted.

## Where things are
- `lib/render.mjs` the pages, `public/styles.css` the look, `lib/plates.mjs` the illustrations
- `scripts/film.mjs` prepares a video for the front page, where it plays by itself on repeat (`public/pictures/writing-desk.*`)
- `public/motion.js` the movement: smooth scrolling, reveals, spotlight, tilt, magnetic buttons and the pointer ring. `public/site.js` holds the menus and forms
- `lib/desk.mjs` the writing desk, `lib/app.mjs` what each address does, `lib/store.mjs` where writing is kept (a Cloudflare D1 database, with pictures in KV)
- `worker.mjs` the way in on Cloudflare, including the limit on form posts
- `public/brand` the logo, monogram, favicon and social profile picture

Settings has a backup button that downloads everything in one file.
