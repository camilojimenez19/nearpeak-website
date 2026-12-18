import { defineConfig } from 'astro/config';

// Production: https://nearpeak.dev (Cloudflare Pages, served from the root).
// The GitHub Pages workflow overrides these to serve from /nearpeak-website/.
const site = process.env.SITE_URL ?? 'https://nearpeak.dev';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
