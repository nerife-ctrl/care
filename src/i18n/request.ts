import { getRequestConfig } from 'next-intl/server';
import { cookies, headers } from 'next/headers';
import { getCachedSettings } from '@/lib/cache';
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  isValidLocale,
  normalizeLocale,
  type Locale,
} from '@/i18n/config';
import { getCareiDictionary } from '@/i18n/dictionaries';

async function loadBaseMessages(locale: string): Promise<Record<string, any>> {
  switch (locale) {
    case 'en':
      return (await import('../../messages/en.json')).default;
    case 'de':
      return (await import('../../messages/de.json')).default;
    case 'da':
      return (await import('../../messages/da.json')).default;
    case 'hu':
      return (await import('../../messages/hu.json')).default;
    case 'no':
      return (await import('../../messages/no.json')).default;
    case 'pt':
      return (await import('../../messages/pt.json')).default;
    case 'es':
      return (await import('../../messages/es.json')).default;
    case 'fr':
    default:
      return (await import('../../messages/fr.json')).default;
  }
}

export default getRequestConfig(async () => {
  let headerLocale: string | null = null;
  let headerPathname = '/';
  let cookieLocale: string | undefined;

  try {
    const headersList = await headers();
    headerLocale = headersList.get('x-locale');
    headerPathname = headersList.get('x-pathname') || '/';
  } catch {
    // Graceful fallback during static prerendering outside request scope
  }

  try {
    const cookieStore = await cookies();
    cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  } catch {
    // Graceful fallback during static prerendering outside request scope
  }

  const isAdminRoute = headerPathname.startsWith('/admin');
  let locale: string = DEFAULT_LOCALE;

  if (!isAdminRoute && isValidLocale(headerLocale)) {
    locale = headerLocale.toLowerCase();
  } else if (!isAdminRoute && isValidLocale(cookieLocale)) {
    locale = cookieLocale.toLowerCase();
  } else {
    try {
      const settings = await getCachedSettings();
      if (settings.active_language) {
        locale = settings.active_language;
      }
    } catch (error) {
      console.error('Failed to fetch cached i18n settings', error);
    }
  }

  const careiLocale: Locale = normalizeLocale(locale);
  const [baseMessages, careiDict] = await Promise.all([
    loadBaseMessages(locale),
    getCareiDictionary(careiLocale),
  ]);

  return {
    locale: careiLocale,
    messages: {
      ...baseMessages,
      Carei: careiDict,
    },
  };
});
