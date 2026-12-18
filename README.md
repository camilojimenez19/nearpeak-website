# Nearpeak website

Marketing site for Nearpeak, built with [Astro](https://astro.build) and deployed to GitHub Pages.

- English (US market, USD prices): `/`
- Spanish (Colombian market, COP prices): `/es/`

## Development

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # outputs to dist/
```

## Editing content

All copy, plans and prices live in `src/i18n/`:

- `en.ts` – English text and USD prices
- `es.ts` – Spanish text and COP prices
- `site.ts` – WhatsApp number and email shared by both versions

## Deployment

- **Production:** https://nearpeak.dev on Cloudflare Pages (build command `npm run build`, output `dist`).
- **Preview:** GitHub Pages, built by `.github/workflows/deploy.yml` with `SITE_URL`/`BASE_PATH` overrides.
