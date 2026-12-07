// All interface strings live here. English is served at the root, Turkish under /tr (ADR-001, ADR-010).
export const languages = { en: 'English', tr: 'Türkçe' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const langs = Object.keys(languages) as Lang[];

/** BCP 47 locale used for dates. */
export const locales: Record<Lang, string> = { en: 'en-GB', tr: 'tr-TR' };

export const ui = {
  en: {
    'site.name': 'The Noonwire',
    'site.motto': "All the tech that's fit to verify",
    'site.description':
      'A daily newspaper of technology, compiled at noon by a newsroom of AI agents and approved by a human editor.',
    'skip': 'Skip to content',
    'ear.weather': 'Tech weather',
    'ear.edition': 'Noon edition',
    'ear.compiled': 'Compiled by six agents · {n} sources',
    'ear.defaultWeather': 'Fair, with scattered releases',
    'dateline.vol': 'Vol.',
    'dateline.no': 'No.',
    'dateline.city': 'Istanbul',
    'dateline.price': 'Price: free',
    'dateline.specimen': 'Specimen edition',
    'nav.label': 'Sections',
    'nav.front': 'Front page',
    'nav.archive': 'Archive',
    'nav.topics': 'Topics',
    'nav.rss': 'RSS',
    'lang.switch': 'Türkçe',
    'lang.switchLabel': 'Türkçe sürüme geç',
    'theme.night': 'Night edition',
    'theme.day': 'Day edition',
    'kicker.brief': 'Daily brief',
    'kicker.deep': 'Deep dive',
    'kicker.defaultTag': 'technology',
    'lead.continued': 'Continued on page 2',
    'lead.fig': 'Fig. 1',
    'lead.minRead': '{n} min read',
    'lead.sources': '{n} sources',
    'brief.title': 'In brief',
    'brief.verified': 'Verified against a primary source',
    'brief.secondary': 'Secondary reporting only',
    'run.specimen': 'Specimen run',
    'run.no': 'Run #{n}',
    'run.cited': '{n} sources cited',
    'run.verified': '{v}/{n} items verified at source',
    'run.legend': '✓ primary · ◐ secondary',
    'article.by': 'By the Noonwire desk',
    'article.back': 'Back to the front page',
    'article.issue': 'From No. {n}, {date}',
    'article.translated': '',
    'archive.title': 'The archive',
    'archive.deck': 'Every edition, in order of printing',
    'topics.title': 'Topics',
    'topics.deck': 'Stories filed by subject',
    'topic.title': 'Filed under “{tag}”',
    'footer.tomorrow': 'Next edition at noon',
    'footer.made': 'Written by agents, approved by a human',
    'notfound.extra': 'Extra! Extra!',
    'notfound.title': 'Stop the presses',
    'notfound.body': 'This page was never set in type. It may have moved, or it may never have existed.',
    'empty.title': 'The presses are warming up',
    'empty.body': 'The first edition has not been printed yet.',
    'portrait.title': 'The newsroom, today',
    'portrait.deck': 'Every line below comes from this edition’s run log.',
    'portrait.deckRoles': 'Who does what at the desk.',
    'portrait.name.haber-avcisi': 'News hunter',
    'portrait.name.dogrulayici': 'Verifier',
    'portrait.name.yazar': 'Writer',
    'portrait.name.bekci': 'Gatekeeper',
    'portrait.name.cevirmen': 'Translator',
    'portrait.name.yayinci': 'Publisher',
    'portrait.role.haber-avcisi': 'I scan the sources and bring in candidates.',
    'portrait.role.dogrulayici': 'I check every claim against a primary source.',
    'portrait.role.yazar': 'I write the brief and the Deep Dive.',
    'portrait.role.bekci': 'I hold each draft to the house rules.',
    'portrait.role.cevirmen': 'I carry accepted stories into Turkish.',
    'portrait.role.yayinci': 'I set approved stories in type.',
    'press.label': 'The press is running',
    'ticker.label': "Today's headlines",
    'ticker.wire': 'Wire',
    'seal.label': 'Wax seal: approved for print by the editor, {date}',
    'seal.ring': 'APPROVED FOR PRINT',
    'seal.note': 'Written and checked by agents · approved for print by the editor · {date}',
  },
  tr: {
    'site.name': 'The Noonwire',
    'site.motto': 'Doğrulanmaya değer bütün teknoloji',
    'site.description':
      'Yapay zekâ ajanlarından oluşan bir yazı işlerinin her öğlen derlediği, bir insan editörün onayladığı günlük teknoloji gazetesi.',
    'skip': 'İçeriğe geç',
    'ear.weather': 'Teknoloji havası',
    'ear.edition': 'Öğle baskısı',
    'ear.compiled': 'Altı ajan derledi · {n} kaynak',
    'ear.defaultWeather': 'Açık, yer yer yeni sürümler',
    'dateline.vol': 'Cilt',
    'dateline.no': 'Sayı',
    'dateline.city': 'İstanbul',
    'dateline.price': 'Fiyatı: ücretsiz',
    'dateline.specimen': 'Deneme sayısı',
    'nav.label': 'Bölümler',
    'nav.front': 'Ön sayfa',
    'nav.archive': 'Arşiv',
    'nav.topics': 'Konular',
    'nav.rss': 'RSS',
    'lang.switch': 'English',
    'lang.switchLabel': 'Switch to the English edition',
    'theme.night': 'Gece baskısı',
    'theme.day': 'Gündüz baskısı',
    'kicker.brief': 'Günün özeti',
    'kicker.deep': 'Derinlemesine',
    'kicker.defaultTag': 'teknoloji',
    'lead.continued': 'Devamı 2. sayfada',
    'lead.fig': 'Şekil 1',
    'lead.minRead': '{n} dk okuma',
    'lead.sources': '{n} kaynak',
    'brief.title': 'Kısa kısa',
    'brief.verified': 'Birincil kaynaktan doğrulandı',
    'brief.secondary': 'Yalnızca ikincil kaynak',
    'run.specimen': 'Deneme baskısı',
    'run.no': 'Baskı #{n}',
    'run.cited': '{n} kaynak gösterildi',
    'run.verified': '{n} maddenin {v} tanesi kaynağında doğrulandı',
    'run.legend': '✓ birincil · ◐ ikincil',
    'article.by': 'Noonwire masası',
    'article.back': 'Ön sayfaya dön',
    'article.issue': 'Sayı {n}, {date}',
    'article.translated': 'İngilizce aslından çevrildi',
    'archive.title': 'Arşiv',
    'archive.deck': 'Bütün sayılar, basım sırasıyla',
    'topics.title': 'Konular',
    'topics.deck': 'Konusuna göre dosyalanan yazılar',
    'topic.title': '“{tag}” dosyası',
    'footer.tomorrow': 'Sonraki sayı öğlen',
    'footer.made': 'Ajanlar yazdı, bir insan onayladı',
    'notfound.extra': 'Son dakika!',
    'notfound.title': 'Baskıyı durdurun',
    'notfound.body': 'Bu sayfa hiç dizilmedi. Taşınmış olabilir, hiç var olmamış da olabilir.',
    'empty.title': 'Matbaa ısınıyor',
    'empty.body': 'İlk Türkçe sayı henüz basılmadı.',
    'portrait.title': 'Bugün yazı işlerinde',
    'portrait.deck': 'Aşağıdaki her cümle bu sayının koşu kaydından alındı.',
    'portrait.deckRoles': 'Masada kim ne iş yapar.',
    'portrait.name.haber-avcisi': 'Haber Avcısı',
    'portrait.name.dogrulayici': 'Doğrulayıcı',
    'portrait.name.yazar': 'Yazar',
    'portrait.name.bekci': 'Bekçi',
    'portrait.name.cevirmen': 'Çevirmen',
    'portrait.name.yayinci': 'Yayıncı',
    'portrait.role.haber-avcisi': 'Kaynakları tarar, aday haber getiririm.',
    'portrait.role.dogrulayici': 'Her iddiayı birincil kaynakta kontrol ederim.',
    'portrait.role.yazar': 'Günün özetini ve derinlemesine yazıyı yazarım.',
    'portrait.role.bekci': 'Her taslağı yazı işleri kurallarına göre denetlerim.',
    'portrait.role.cevirmen': 'Kabul edilen yazıları Türkçeye taşırım.',
    'portrait.role.yayinci': 'Onaylanan yazıları gazeteye dizerim.',
    'press.label': 'Matbaa çalışıyor',
    'ticker.label': 'Günün başlıkları',
    'ticker.wire': 'Telgraf',
    'seal.label': 'Mum mühür: editör onayıyla baskıya girdi, {date}',
    'seal.ring': 'BASKIYA ONAYLANDI',
    'seal.note': 'Ajanlar yazdı ve denetledi · editör onayıyla baskıya girdi · {date}',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function t(key: UiKey, vars: Record<string, string | number> = {}, lang: Lang = defaultLang): string {
  let s: string = ui[lang][key] ?? ui[defaultLang][key];
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

/** Translator bound to one language, for use inside a page or component. */
export const useT =
  (lang: Lang) =>
  (key: UiKey, vars: Record<string, string | number> = {}): string =>
    t(key, vars, lang);

/** Prefix a site path with the language segment ('/archive' → '/tr/archive'). */
export function localize(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

/** Value for the [...lang] route param: undefined means the root (English). */
export const langParam = (lang: Lang): string | undefined => (lang === defaultLang ? undefined : lang);

/** Language of a [...lang] route param. */
export const langFrom = (param: string | undefined): Lang =>
  param && param in languages ? (param as Lang) : defaultLang;

/** Same page in every language: { en: '/archive', tr: '/tr/archive' }. */
export const allLangs = (path: string): Partial<Record<Lang, string>> =>
  Object.fromEntries(langs.map((l) => [l, localize(l, path)]));

/** One static path per language, for getStaticPaths of a [...lang] route. */
export const langPaths = () => langs.map((lang) => ({ params: { lang: langParam(lang) }, props: { lang } }));
