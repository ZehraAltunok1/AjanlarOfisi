import type { APIContext } from 'astro';
import { langFrom, langPaths, localize, useT } from '../../i18n/ui';

export const getStaticPaths = langPaths;

/** Web app manifest, one per language, so the installed app opens in the reader's language (ADR-014). */
export function GET(context: APIContext) {
  const lang = langFrom(context.params.lang);
  const t = useT(lang);
  const manifest = {
    id: localize(lang, '/'),
    name: t('site.name'),
    short_name: 'Noonwire',
    description: t('site.description'),
    lang,
    start_url: localize(lang, '/'),
    scope: '/',
    display: 'standalone',
    background_color: '#16140f',
    theme_color: '#16140f',
    categories: ['news'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json' },
  });
}
