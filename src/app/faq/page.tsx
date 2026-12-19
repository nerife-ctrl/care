import { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import HGFPageContent from '@/components/faq/HGFPageContent';
import { SITE_URL } from '@/lib/site';
import { buildHreflangAlternates, localizePath, normalizeLocale } from '@/i18n/config';
import { getCareiDictionary } from '@/i18n/dictionaries';

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const locale = normalizeLocale(await getLocale());
  const dict = await getCareiDictionary(locale);

  return {
    title: dict.seo.faqTitle,
    description: dict.seo.faqDescription,
    alternates: {
      canonical: `${SITE_URL}${localizePath('/faq', locale)}`,
      languages: buildHreflangAlternates(SITE_URL, '/faq'),
    },
  };
}

export default function FAQPage() {
  return <HGFPageContent />;
}
