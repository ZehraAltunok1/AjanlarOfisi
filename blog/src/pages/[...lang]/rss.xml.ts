import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts, postUrl } from '../../lib/editions';
import { langFrom, langPaths, useT } from '../../i18n/ui';

export const getStaticPaths = langPaths;

export async function GET(context: APIContext) {
  const lang = langFrom(context.params.lang);
  const t = useT(lang);
  const posts = await getPublishedPosts(lang);
  return rss({
    customData: `<language>${lang}</language>`,
    title: t('site.name'),
    description: t('site.description'),
    site: context.site ?? 'http://localhost:4321',
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.publishedAt ?? p.data.date,
      link: postUrl(p),
      categories: p.data.tags,
    })),
  });
}
