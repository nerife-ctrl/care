import { NextIntlClientProvider } from 'next-intl';
import { getCachedSettings } from '@/lib/cache';
import { DEFAULT_LOCALE } from '@/i18n/config';
import { loadMessagesForLocale } from '@/i18n/loadMessages';

export const dynamic = 'force-dynamic';

export default async function AdminRootLayout({ children }: { children: React.ReactNode }) {
  let adminLocale: string = DEFAULT_LOCALE;
  try {
    const settings = await getCachedSettings();
    if (settings.translation_scope !== 'frontend_only' && settings.active_language) {
      adminLocale = settings.active_language;
    }
  } catch (error) {
    console.error('Failed to resolve admin locale', error);
  }

  const { locale, messages } = await loadMessagesForLocale(adminLocale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
