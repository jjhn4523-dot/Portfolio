# Saerom Jang — Portfolio

Static portfolio site. Content lives in `content/` (one JSON file per project), images in `images/`.
Edit everything at `/admin` (Sveltia CMS, GitHub sign-in). Each save commits to `main`; Netlify rebuilds
`content/index.json` with `node scripts/build-index.js` and redeploys in about a minute.
