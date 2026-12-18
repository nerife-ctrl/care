import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { localizePath, normalizeLocale } from '@/i18n/config';

export default async function DevisRedirectPage() {
  const locale = normalizeLocale(await getLocale());
  redirect(localizePath('/demander-un-devis', locale));
}
