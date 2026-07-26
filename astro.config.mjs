// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * GitHub Pages project site:
 * https://fantasymetals.github.io/hypothium-zero-day-guide/
 * `site` + `base` together drive canonical URLs, the sitemap and every
 * internal link built through `src/lib/url.ts`.
 *
 * Override the base for a user/organisation site or a custom domain by
 * setting PAGES_BASE at build time (see README.md).
 */
const SITE = process.env.PAGES_SITE ?? 'https://fantasymetals.github.io';
const BASE = process.env.PAGES_BASE ?? '/hypothium-zero-day-guide';

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Keep the generated CSS in one request; the whole sheet is a few KB.
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  devToolbar: { enabled: false },
  compressHTML: true,
});
