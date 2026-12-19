import { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import ContactPageContent from '@/components/contact/ContactPageContent';
import { SITE_URL } from '@/lib/site';
import { buildHreflangAlternates, localizePath, normalizeLocale } from '@/i18n/config';
import { getCareiDictionary } from '@/i18n/dictionaries';

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const locale = normalizeLocale(await getLocale());
  const dict = await getCareiDictionary(locale);

  return {
    title: dict.seo.contactTitle,
    description: dict.seo.contactDescription,
    alternates: {
      canonical: `${SITE_URL}${localizePath('/contact', locale)}`,
      languages: buildHreflangAlternates(SITE_URL, '/contact'),
    },
  };
}

export default function ContactPage() {
  return <ContactPageContent />;
}
