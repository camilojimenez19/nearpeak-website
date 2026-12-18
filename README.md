# Nearpeak website

Marketing site for Nearpeak, built with [Astro](https://astro.build) and deployed to GitHub Pages.

- English (US market, USD prices): `/`
- Spanish (Colombian market, COP prices): `/es/`

## Development

```bash
npm install
npm run dev      # http://localhost:4321/nearpeak-website/
npm run build    # outputs to dist/
```

## Editing content

All copy, plans and prices live in `src/i18n/`:

- `en.ts` – English text and USD prices
- `es.ts` – Spanish text and COP prices
- `site.ts` – WhatsApp number and email shared by both versions

## Deployment

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.
When a custom domain is added, update `site` and remove `base` in `astro.config.mjs`.
