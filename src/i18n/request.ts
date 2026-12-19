import { getRequestConfig } from 'next-intl/server';
import { getCachedSettings } from '@/lib/cache';
import { DEFAULT_LOCALE } from '@/i18n/config';
import { loadMessagesForLocale } from '@/i18n/loadMessages';

/**
 * Pure ISR-safe next-intl request config.
 * IMPORTANT: Never call headers() or cookies() here — doing so opts EVERY public
 * storefront route out of Static Generation / ISR and hammers Neon Postgres.
 * Admin-only language overrides are handled inside src/app/admin/layout.tsx.
 */
export default getRequestConfig(async () => {
  let locale: string = DEFAULT_LOCALE;

  try {
    const settings = await getCachedSettings();
    if (settings.translation_scope !== 'admin_only' && settings.active_language) {
      locale = settings.active_language;
    }
  } catch (error) {
    console.error('Failed to fetch cached i18n settings', error);
  }

  return loadMessagesForLocale(locale);
});
