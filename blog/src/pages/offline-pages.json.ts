import { getEditions, postUrl } from '../lib/editions';
import { langs, localize } from '../i18n/ui';
import { PLATES } from '../lib/motifs';

/** How many recent editions the installed app keeps for reading offline (ADR-014). */
const KEEP = 7;

/**
 * The list the service worker (public/sw.js) caches: the app shell, the last few editions in every
 * language and the images they use. Rebuilt with the site, so each new edition updates it.
 */
export async function GET() {
  const urls = new Set<string>(['/offline', '/favicon.svg', '/icons/icon-192.png']);
  for (const lang of langs) {
    for (const path of ['/', '/archive', '/topics', '/search', '/follow']) urls.add(localize(lang, path));
    const editions = (await getEditions(lang)).slice(0, KEEP);
    for (const e of editions) {
      urls.add(localize(lang, `/issue/${e.dateKey}`));
      if (e.brief) urls.add(postUrl(e.brief));
      if (e.article) urls.add(postUrl(e.article));
    }
  }
  for (const plate of Object.values(PLATES)) urls.add(`/engravings/${plate.src}`);
  for (const id of ['haber-avcisi', 'dogrulayici', 'yazar', 'bekci', 'cevirmen', 'yayinci']) urls.add(`/engravings/agent-${id}.jpg`);
  for (const orn of ['orn-rule', 'orn-section', 'orn-swash']) urls.add(`/engravings/${orn}.png`);
  return new Response(JSON.stringify({ version: new Date().toISOString(), urls: [...urls] }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
