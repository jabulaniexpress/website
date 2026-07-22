# jabulaniexpress.com

Landing page for Jabulani Express - authentic new and UK-used phones at
2A Olaide Tomori Street, Computer Village, Ikeja, Lagos.

Static single page (Vite, no framework): typographic hero, offers,
a ReLife band linking to the trade-in calculator at
[tradein.jabulaniexpress.com](https://tradein.jabulaniexpress.com/)
(separate repo: `jabulaniexpress/trade-in`), the official-lines registry,
and the store/visit section.

## Editing content

Everything lives in `index.html` - copy, phone numbers, links. Styles are
in `src/style.css`, the small scroll/reveal script in `src/main.js`.
Brand rule: the official lines list must stay in sync with the trade-in
page. Commit and push to `main` - the site redeploys automatically.

## Local dev (Docker - nothing installs on the host)

```sh
docker compose up dev              # dev server at http://localhost:5174
docker compose run --rm build      # production build -> dist/
```

## Deploy - GitHub Pages

`.github/workflows/deploy.yml` builds and publishes `dist/` on every push
to `main`. One-time repo setup: Settings → Pages → Source: GitHub Actions,
then set the custom domain `jabulaniexpress.com` (apex A records at the
DNS host must point to GitHub Pages: 185.199.108.153, 185.199.109.153,
185.199.110.153, 185.199.111.153).
