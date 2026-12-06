# Dr. Louis Atallah Labib — clinic website (design demo)

A one-page Arabic (RTL) redesign for **د. لويس عطاالله لبيب** (أسنان), مصر الجديدة, القاهرة.

> **Demo, not official.** This page is a design concept. It is not the clinic's website and is not endorsed by the clinic.
> The page carries `noindex, nofollow` and a `robots.txt` block.

## Links

- Live demo (this repo, GitHub Pages): https://kareemaboeluser.github.io/dr-louis-atallah-clinic-site/
- Hosted preview it was built from: https://files.instinct.com/0bgemf8wwon4
- The current (old) site being redesigned: https://drlouisatallah.wixsite.com/myclinic

## Stack

Static site, no build step at runtime.

```
.
├── index.html          # loader + page config
├── main.js             # the compiled page (React, bundled)
├── main.css            # all styles, fonts referenced from ./assets
├── assets/             # fonts, images used by the page
├── source/             # the original project source (App.tsx, style.css, photos, fonts)
├── robots.txt
└── .nojekyll           # tells GitHub Pages to serve files as-is
```

## Editing

- The page markup is compiled into `main.js`; the readable source is `source/src/App.tsx` and `source/src/style.css`.
  Rebuild the File project from that source to change the layout, then replace `main.js`/`main.css`/`assets` here.
- Text, prices and hours live in `source/src/App.tsx`.

## Before this goes anywhere near the clinic

1. Confirm prices, opening hours and address with the clinic.
2. Replace any generated images with real photography if the clinic has it.
3. Get the clinic's approval before using their name, credentials or reviews on a public page.
4. Only then consider removing the `noindex` meta tag and the `robots.txt` block.
