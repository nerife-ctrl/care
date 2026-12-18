import { DEFAULT_LOCALE, normalizeLocale, type Locale } from '@/i18n/config';
import type { CareiDictionary } from './types';

export type { CareiDictionary, FaqTopic } from './types';

export async function getCareiDictionary(locale: string): Promise<CareiDictionary> {
  const normalized: Locale = normalizeLocale(locale);
  switch (normalized) {
    case 'en':
      return (await import('./en')).default;
    case 'de':
      return (await import('./de')).default;
    case 'da':
      return (await import('./da')).default;
    case 'hu':
      return (await import('./hu')).default;
    case 'no':
      return (await import('./no')).default;
    case 'fr':
    default:
      return (await import(`./${DEFAULT_LOCALE}`)).default;
  }
}
