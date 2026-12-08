# ELYSIAN — fictional luxury destination website

ELYSIAN is a fictional concept for portfolio use. No bookings or real services exist.

## Run it on Windows (no installation of Node needed)
1. Extract the ZIP (right-click > Extract All) to `D:\projects`.
2. Open the folder `D:\projects\ELYSIAN-WEBSITE`.
3. Easiest: double-click `index.html`. (The site works from a file.)
4. Better, for testing videos: open the folder, click the address bar, type `cmd`, press Enter, then run `py -m http.server 8000` (needs Python) and open http://localhost:8000 in your browser. Stop with Ctrl+C.

## Replace images and videos
All text and media is controlled by ONE file: `assets/js/content.js`. Open it in Notepad or VS Code.
1. Put your file in the matching folder inside `public/media/` (hero, destinations, residences, experiences, gallery, videos, posters).
2. In `content.js` find the entry (for example `gallery/g01.jpg`) and change the `file` name, or copy an entry and paste it as a new line.
- New photo: put `sunset.jpg` in `public/media/gallery/`, then add `{ file:"gallery/sunset.jpg", alt:"Sunset terrace", caption:"Sunset", tone:"above", world:"above" },`
- New video: put `film.mp4` in `public/media/videos/` and a still frame `film.jpg` in `public/media/posters/`, then add `{ video:"videos/film.mp4", poster:"posters/film.jpg", caption:"My film", tone:"beyond", world:"beyond" },`
- Hero video: save as `public/media/videos/hero.mp4` (and optionally `hero.webm`), plus a poster `public/media/posters/hero.jpg`. No code changes needed.
- Supported: JPG, PNG, WebP, MP4, WebM. Optional responsive images: `srcset:"gallery/a-800.jpg 800w, gallery/a-1600.jpg 1600w"`.
- Missing files never break the page: a designed placeholder appears showing the path to add. The hero shows an animated five-scene placeholder until a real video exists.
Tip: keep the hero video under about 10 MB, muted, 1080p, H.264.

## Deploy
Upload the whole folder to any static host: Netlify (drag and drop the folder at app.netlify.com/drop), Cloudflare Pages, GitHub Pages or Vercel. No build step.

## Limits
- The inquiry form has no server; it only shows a confirmation. To receive messages, connect a form service (e.g. Formspree) later.
- No real photos or footage are included; placeholders are used until you add yours.
