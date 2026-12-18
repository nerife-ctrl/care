export const SUPPORTED_LOCALES = ['fr', 'en', 'de', 'da', 'hu', 'no'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'fr';

export const LOCALE_COOKIE_NAME = 'NEXT_LOCALE';

export interface LocaleMeta {
  code: Locale;
  label: string;
  short: string;
  flag: string;
  ogLocale: string;
  htmlLang: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  fr: { code: 'fr', label: 'Français', short: 'FR', flag: '🇫🇷', ogLocale: 'fr_FR', htmlLang: 'fr' },
  en: { code: 'en', label: 'English', short: 'EN', flag: '🇬🇧', ogLocale: 'en_GB', htmlLang: 'en' },
  de: { code: 'de', label: 'Deutsch', short: 'DE', flag: '🇩🇪', ogLocale: 'de_DE', htmlLang: 'de' },
  da: { code: 'da', label: 'Dansk', short: 'DA', flag: '🇩🇰', ogLocale: 'da_DK', htmlLang: 'da' },
  hu: { code: 'hu', label: 'Magyar', short: 'HU', flag: '🇭🇺', ogLocale: 'hu_HU', htmlLang: 'hu' },
  no: { code: 'no', label: 'Norsk', short: 'NO', flag: '🇳🇴', ogLocale: 'nb_NO', htmlLang: 'nb' },
};

export function isValidLocale(value?: string | null): value is Locale {
  if (!value) return false;
  return (SUPPORTED_LOCALES as readonly string[]).includes(value.toLowerCase());
}

export function normalizeLocale(value?: string | null): Locale {
  const lower = (value || '').trim().toLowerCase();
  if (lower === 'nb' || lower === 'nn') return 'no';
  return isValidLocale(lower) ? lower : DEFAULT_LOCALE;
}

export function stripLocaleFromPath(pathname: string): {
  locale: Locale | null;
  pathWithoutLocale: string;
} {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = normalized.split('/');
  const firstSegment = segments[1]?.toLowerCase();

  if (isValidLocale(firstSegment)) {
    const rest = segments.slice(2).join('/');
    return {
      locale: firstSegment,
      pathWithoutLocale: rest ? `/${rest}` : '/',
    };
  }

  return {
    locale: null,
    pathWithoutLocale: normalized || '/',
  };
}

const UNLOCALIZED_PREFIXES = ['/admin', '/api', '/_next', '/images', '/preview'];

export function localizePath(href: string, locale: Locale): string {
  if (!href) return `/${locale}`;
  if (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('//') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#')
  ) {
    return href;
  }

  // Extract ?query and #hash cleanly
  const hashIdx = href.indexOf('#');
  const hashPart = hashIdx >= 0 ? href.slice(hashIdx) : '';
  const beforeHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;

  const queryIdx = beforeHash.indexOf('?');
  const queryPart = queryIdx >= 0 ? beforeHash.slice(queryIdx) : '';
  const rawPath = queryIdx >= 0 ? beforeHash.slice(0, queryIdx) : beforeHash;

  const cleanPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;

  if (UNLOCALIZED_PREFIXES.some((prefix) => cleanPath.startsWith(prefix))) {
    return href;
  }

  const { pathWithoutLocale } = stripLocaleFromPath(cleanPath);
  const localizedBase = pathWithoutLocale === '/' ? `/${locale}` : `/${locale}${pathWithoutLocale}`;

  return `${localizedBase}${queryPart}${hashPart}`;
}

export function detectLocaleFromAcceptLanguage(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const parsed = acceptLanguage
    .split(',')
    .map((entry) => {
      const [langPart, ...params] = entry.trim().split(';');
      const qParam = params.find((p) => p.trim().startsWith('q='));
      const q = qParam ? parseFloat(qParam.trim().slice(2)) : 1;
      return {
        tag: (langPart || '').trim().toLowerCase(),
        q: Number.isFinite(q) ? q : 1,
      };
    })
    .filter((item) => item.tag.length > 0)
    .sort((a, b) => b.q - a.q);

  for (const item of parsed) {
    const base = item.tag.split('-')[0];
    if (base === 'nb' || base === 'nn') return 'no';
    if (isValidLocale(base)) return base;
  }

  return DEFAULT_LOCALE;
}

export function buildHreflangAlternates(
  siteUrl: string,
  pathWithoutLocale: string
): Record<string, string> {
  const baseUrl = siteUrl.replace(/\/$/, '');
  const cleanPath =
    !pathWithoutLocale || pathWithoutLocale === '/'
      ? ''
      : pathWithoutLocale.startsWith('/')
        ? pathWithoutLocale
        : `/${pathWithoutLocale}`;

  const alternates: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    alternates[loc] = `${baseUrl}/${loc}${cleanPath}`;
  }
  alternates['x-default'] = `${baseUrl}/${DEFAULT_LOCALE}${cleanPath}`;

  return alternates;
}
