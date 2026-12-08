import { defineConfig } from 'astro/config';

// Public address used for canonical links, RSS and the follow page.
// SITE_URL wins if set; on Vercel the project's production domain is used (ADR-005, ADR-014).
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:4321');

export default defineConfig({
  site,
  trailingSlash: 'ignore',
});
