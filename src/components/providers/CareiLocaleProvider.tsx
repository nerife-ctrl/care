'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import {
  LOCALE_META,
  stripLocaleFromPath,
  type Locale,
} from '@/i18n/config';
import { getCareiDictionary } from '@/i18n/dictionaries';

interface CareiLocaleProviderProps {
  initialLocale: Locale;
  initialMessages: Record<string, any>;
  children: React.ReactNode;
}

const clientMessagesCache = new Map<Locale, Record<string, any>>();

async function loadClientBaseMessages(locale: Locale): Promise<Record<string, any>> {
  switch (locale) {
    case 'en':
      return (await import('../../../messages/en.json')).default;
    case 'de':
      return (await import('../../../messages/de.json')).default;
    case 'da':
      return (await import('../../../messages/da.json')).default;
    case 'hu':
      return (await import('../../../messages/hu.json')).default;
    case 'no':
      return (await import('../../../messages/no.json')).default;
    case 'fr':
    default:
      return (await import('../../../messages/fr.json')).default;
  }
}

export default function CareiLocaleProvider({
  initialLocale,
  initialMessages,
  children,
}: CareiLocaleProviderProps) {
  const pathname = usePathname() || '/';
  const isAdmin = pathname.startsWith('/admin');
  const { locale: pathLocale } = stripLocaleFromPath(pathname);

  const [state, setState] = useState<{
    locale: Locale;
    messages: Record<string, any>;
  }>(() => {
    clientMessagesCache.set(initialLocale, initialMessages);
    return { locale: initialLocale, messages: initialMessages };
  });

  useEffect(() => {
    if (isAdmin) return;
    const targetLocale: Locale = pathLocale || initialLocale;

    if (typeof document !== 'undefined') {
      document.documentElement.lang = LOCALE_META[targetLocale].htmlLang;
    }

    if (targetLocale === state.locale) return;

    const cached = clientMessagesCache.get(targetLocale);
    if (cached) {
      setState({ locale: targetLocale, messages: cached });
      return;
    }

    let cancelled = false;
    Promise.all([
      loadClientBaseMessages(targetLocale),
      getCareiDictionary(targetLocale),
    ])
      .then(([base, careiDict]) => {
        const merged = { ...base, Carei: careiDict };
        clientMessagesCache.set(targetLocale, merged);
        if (!cancelled) {
          setState({ locale: targetLocale, messages: merged });
        }
      })
      .catch((err) => {
        console.error('Failed to load client locale bundle:', targetLocale, err);
      });

    return () => {
      cancelled = true;
    };
  }, [initialLocale, isAdmin, pathLocale, state.locale]);

  return (
    <NextIntlClientProvider locale={state.locale} messages={state.messages}>
      {children}
    </NextIntlClientProvider>
  );
}
