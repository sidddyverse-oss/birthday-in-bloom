# Birthday Scrapbook

A mobile-first birthday experience made with React and Vite. It brings together a birthday greeting, personal letters, a photo scrapbook, small interactive surprises, and a wish jar.

## What's inside

- **Birthday home:** an opening animation, birthday countdown, portrait, and interactive letter.
- **Love letter:** an envelope with personal notes that can be browsed and moved around.
- **Scrapbook:** photos, a memory timeline, flip cards, stickers, and a birthday wish jar.
- **Treasure hunt:** find hidden hearts across the experience to reveal a birthday surprise. Progress is saved in the browser.
- **Phone-friendly layouts:** pages and controls are designed for small screens and touch.

## Pages

| URL | Page |
| --- | --- |
| `/` | Birthday home |
| `/love-letter` | Love letter and notes |
| `/scrapbook` | Memories, timeline, reasons, and wish jar |

## Run locally

You'll need Node.js 18 or newer and npm.

```bash
git clone https://github.com/Munna-Scriptz/Happy-Birthday.git
cd Happy-Birthday
npm ci
npm run dev
```

Open the local address printed by Vite.

## Personalize it

Most of the birthday content lives in [`src/data/siteData.js`](src/data/siteData.js). Update the names, messages, notes, memories, reasons, wishes, and scrapbook text there.

Photos and other static files live in `src/assets/` and `public/`. When changing the birthday, keep the `birthday`, `birthdayMonth`, and `birthdayDay` values in `siteData.js` in sync. The little letter also has its own displayed date in that file.

## Build and preview

```bash
npm run lint
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Vercel

Import the repository into Vercel and use:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install` (or `npm ci`)
- **Environment variables:** none

[`vercel.json`](vercel.json) contains the security headers and single-page-app rewrite needed for direct visits to routes such as `/love-letter` and `/scrapbook`.

For another static host, configure it to serve `index.html` for unknown app routes so client-side navigation works after refresh.

## Tech

React, React Router, Vite, Tailwind CSS, and plain CSS.
