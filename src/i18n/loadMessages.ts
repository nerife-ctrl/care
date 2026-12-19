import { normalizeLocale, type Locale } from '@/i18n/config';
import { getCareiDictionary } from '@/i18n/dictionaries';

export async function loadBaseMessages(locale: string): Promise<Record<string, any>> {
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

export async function loadMessagesForLocale(locale: string): Promise<{
  locale: Locale;
  messages: Record<string, any>;
}> {
  const normalized: Locale = normalizeLocale(locale);
  const [baseMessages, careiDict] = await Promise.all([
    loadBaseMessages(locale),
    getCareiDictionary(normalized),
  ]);

  return {
    locale: normalized,
    messages: {
      ...baseMessages,
      Carei: careiDict,
    },
  };
}
