'use client';

import { useLocale, useMessages } from 'next-intl';
import { normalizeLocale, type Locale } from '@/i18n/config';
import type { CareiDictionary } from '@/i18n/dictionaries/types';
import fr from '@/i18n/dictionaries/fr';

export function useCareiLocale(): Locale {
  const rawLocale = useLocale();
  return normalizeLocale(rawLocale);
}

export function useCareiDict(): CareiDictionary {
  const messages = useMessages() as Record<string, any> | undefined;
  if (messages && messages.Carei) {
    return messages.Carei as CareiDictionary;
  }
  return fr;
}
