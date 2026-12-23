# The Favour Journal

A small website with its own private writing desk. No WordPress, no plugins to update.

## Run it on a computer
`npm install`, then `npm run dev`, then open http://localhost:8888. The desk is at `/desk` (password `desk` on your own computer only). `npm test` runs the checks.

## Put it online (Netlify)
Deploy this folder to a Netlify project. Then, in the project's environment variables:

| Name | What it is |
| --- | --- |
| `ADMIN_PASSWORD` | Favour's password for the writing desk. Use a long one. Required. |
| `RESEND_API_KEY`, `MAIL_FROM` | Turn on newsletter email, through resend.com. `MAIL_FROM` looks like `Favour <letters@yourdomain>`, on a domain verified there. |
| `SITE_URL` | The final address, such as `https://yourdomain`, once there is one. |

Deploy again after changing any of them.

## Before launch
1. Read, edit and publish the drafts at `/desk`. Drafts are only visible while signed in.
2. In Settings, add the email address, Instagram and LinkedIn links and a portrait.
3. In Settings, tick the box that lets search engines list the journal. Until then it stays unlisted.

## Where things are
- `lib/render.mjs` the pages, `public/styles.css` the look, `lib/plates.mjs` the illustrations
- `lib/desk.mjs` the writing desk, `lib/app.mjs` what each address does, `lib/store.mjs` where writing is kept (Netlify Blobs)
- `public/brand` the logo, monogram, favicon and social profile picture

Settings has a backup button that downloads everything in one file.
