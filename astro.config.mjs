import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://<user>.github.io/nearpeak-website/
// When a custom domain is added, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://camilojimenez19.github.io',
  base: '/nearpeak-website',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
