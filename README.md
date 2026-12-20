# 陳又銓 Yu Chuan Chen — Personal website

Static academic portfolio with a bilingual introduction, a circular portrait, blue accents, and system fonts.

The site includes education, the **AudioAvatar** and **Gaze-to-Body** publications, and demos of **Indoor Weather** and **Sheep Invader**. The introduction and footer link to email, GitHub, LeetCode, and a CV hosted on Google Drive.

The navigation highlights the section in view. The site opens in light mode on the first visit and remembers the theme selected in the header when browser storage is available.

## Deploy

In Settings → Pages, set **Build and deployment → Source** to **GitHub Actions**. The `Deploy personal website to GitHub Pages` workflow publishes `public/` on every push to `main`; it can also be run manually from Actions.

Website: https://ycchen12.github.io/

## Edit

- `public/index.html`: content
- `public/style.css`: layout, typography, responsive styles, and reduced-motion support
- `public/app.js`: theme switcher, active navigation link, BibTeX copying, Taipei clock and footer year
- `public/audioavatar.webp` and `public/gaze-to-body.webp`: research figures
- `public/audioavatar.bib` and `public/gaze-to-body.bib`: source citations for the copy buttons. If clipboard access is blocked, the page selects the citation for manual copying. The download links remain available without JavaScript.
- `public/profile.jpg`: personal photo
- `public/social-preview.jpg`: 1200 × 630 link preview with the portrait and bilingual name
- `public/sheep-invader.jpg`: Sheep Invader video thumbnail
- `public/indoor-weather.png`: Indoor Weather cover from the supplied project presentation

Page assets use relative paths. The Open Graph tags in `public/index.html` use absolute production URLs for the homepage and preview image. No build dependencies or Sites hosting credentials are required.

## Preview locally

Run `python -m http.server 8000 --directory public` from the repository root and open `http://localhost:8000/`.
