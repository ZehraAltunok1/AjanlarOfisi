import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, localize, locales, type Lang } from '../i18n/ui';

export type Post = CollectionEntry<'posts'>;

export interface BriefItem {
  headline: string;
  html: string;
  sources: { name: string; url: string }[];
  verified: 'primary' | 'secondary' | 'unknown';
}

export interface Edition {
  lang: Lang;
  dateKey: string; // YYYY-MM-DD
  date: Date;
  number: number; // 0 for the specimen edition
  specimen: boolean;
  brief?: Post;
  article?: Post;
  items: BriefItem[];
  sourceCount: number;
  /** Unique links in the Deep Dive alone (shown next to the lead article). */
  articleSourceCount: number;
}

const FIRST_YEAR = 2026;

export const dateKey = (d: Date): string => d.toISOString().slice(0, 10);

export function formatLongDate(d: Date, lang: Lang = defaultLang): string {
  return new Intl.DateTimeFormat(locales[lang], {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

export function formatShortDate(d: Date, lang: Lang = defaultLang): string {
  return new Intl.DateTimeFormat(locales[lang], { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d);
}

export function toRoman(n: number): string {
  const map: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let out = '';
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out;
}

export const volumeOf = (d: Date): string => toRoman(Math.max(1, d.getUTCFullYear() - FIRST_YEAR + 1));

export const padNo = (n: number): string => String(n).padStart(3, '0');

/** File name without the language folder: 'tr/2026-12-01-brief' → '2026-12-01-brief'. */
export const postSlug = (p: Post): string => p.id.replace(/^[a-z]{2}\//, '');

export const postUrl = (p: Post): string => localize(p.data.lang, `/posts/${postSlug(p)}`);

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Tiny inline-markdown renderer for excerpts: links, bold, italics. Input is escaped first. */
export function inlineMd(s: string): string {
  return escapeHtml(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text: string, url: string) => {
      const external = /^https?:/.test(url);
      return `<a href="${url}"${external ? ' rel="noopener" target="_blank"' : ''}>${text}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;
/** The source line of a brief item, in either language ("Sources:" / "Kaynaklar:"). */
const SOURCE_LINE = /^(Sources?|Kaynaklar|Kaynak):/i;

export function parseBrief(body: string): BriefItem[] {
  const parts = body.split(/^## +/m).slice(1);
  return parts.map((part) => {
    const [first = '', ...rest] = part.split(/\r?\n/);
    const sourceLine = rest.find((l) => SOURCE_LINE.test(l.trim())) ?? '';
    const text = rest
      .filter((l) => l.trim() && !SOURCE_LINE.test(l.trim()))
      .join(' ')
      .trim();
    const sources = [...sourceLine.matchAll(LINK_RE)].map((m) => ({ name: m[1] ?? '', url: m[2] ?? '' }));
    const verified = sourceLine.includes('✅') ? 'primary' : sourceLine.includes('🟡') ? 'secondary' : 'unknown';
    return { headline: first.trim(), html: inlineMd(text), sources, verified };
  });
}

/** First paragraphs of an article (no headings), as inline HTML, up to `maxWords`. */
export function excerpt(body: string, maxWords = 170): string[] {
  const paras = body
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter((p) => p && !p.startsWith('#') && !/^\d+\.\s/.test(p) && !p.startsWith('- '));
  const out: string[] = [];
  let words = 0;
  for (const p of paras) {
    if (words >= maxWords) break;
    const w = p.split(/\s+/);
    if (words + w.length > maxWords && out.length) {
      out.push(inlineMd(w.slice(0, maxWords - words).join(' ') + '…'));
      break;
    }
    out.push(inlineMd(p));
    words += w.length;
  }
  return out;
}

export function countSources(...bodies: (string | undefined)[]): number {
  const urls = new Set<string>();
  for (const b of bodies) for (const m of (b ?? '').matchAll(LINK_RE)) if (m[2]?.startsWith('http')) urls.add(m[2]);
  return urls.size;
}

/** Published posts in one language (or all languages), newest first. */
export async function getPublishedPosts(lang?: Lang): Promise<Post[]> {
  const all = await getCollection(
    'posts',
    ({ data }) => data.status === 'published' && (lang === undefined || data.lang === lang),
  );
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * All editions in one language, newest first. Numbering comes from the dates of every
 * published post (any language), so No. 002 is No. 002 in English and Turkish alike;
 * the specimen is No. 000.
 */
export async function getEditions(lang: Lang = defaultLang): Promise<Edition[]> {
  const everything = await getPublishedPosts();
  const specimenByDate = new Map<string, boolean>();
  for (const p of everything) {
    const k = dateKey(p.data.date);
    specimenByDate.set(k, (specimenByDate.get(k) ?? true) && p.data.specimen);
  }
  const numbers = new Map<string, number>();
  let counter = 0;
  for (const k of [...specimenByDate.keys()].sort()) numbers.set(k, specimenByDate.get(k) ? 0 : ++counter);

  const byDate = new Map<string, Post[]>();
  for (const p of everything.filter((p) => p.data.lang === lang)) {
    const k = dateKey(p.data.date);
    byDate.set(k, [...(byDate.get(k) ?? []), p]);
  }
  return [...byDate.keys()].sort().reverse().map((k) => {
    const group = byDate.get(k) ?? [];
    const brief = group.find((p) => p.data.type === 'brief');
    const article = group.find((p) => p.data.type === 'article');
    return {
      lang,
      dateKey: k,
      date: (brief ?? article)!.data.date,
      number: numbers.get(k) ?? 0,
      specimen: specimenByDate.get(k) ?? false,
      brief,
      article,
      items: brief?.body ? parseBrief(brief.body) : [],
      sourceCount: countSources(brief?.body, article?.body),
      articleSourceCount: countSources(article?.body),
    } satisfies Edition;
  });
}

export async function getEditionFor(post: Post): Promise<Edition | undefined> {
  const editions = await getEditions(post.data.lang);
  return editions.find((e) => e.dateKey === dateKey(post.data.date));
}

/** The same post in another language, if it has been published. */
export async function getTranslation(post: Post, lang: Lang): Promise<Post | undefined> {
  if (post.data.lang === lang) return post;
  const posts = await getPublishedPosts(lang);
  return posts.find((p) => postSlug(p) === postSlug(post));
}
