import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import CareiQuoteSection from '@/components/home/carei/CareiQuoteSection';
import { SITE_URL } from '@/lib/site';
import { buildHreflangAlternates, localizePath, normalizeLocale } from '@/i18n/config';
import { getCareiDictionary } from '@/i18n/dictionaries';

export async function generateMetadata(): Promise<Metadata> {
  const locale = normalizeLocale(await getLocale());
  const dict = await getCareiDictionary(locale);

  return {
    title: dict.seo.quoteTitle,
    description: dict.seo.quoteDescription,
    alternates: {
      canonical: `${SITE_URL}${localizePath('/demander-un-devis', locale)}`,
      languages: buildHreflangAlternates(SITE_URL, '/demander-un-devis'),
    },
  };
}

export default async function DemanderUnDevisPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; details?: string; produit?: string }>;
}) {
  const [params, rawLocale] = await Promise.all([searchParams, getLocale()]);
  const locale = normalizeLocale(rawLocale);
  const dict = await getCareiDictionary(locale);

  const rawSubject = typeof params.subject === 'string' ? params.subject.trim() : '';
  const rawProduit = typeof params.produit === 'string' ? params.produit.trim() : '';
  const rawDetails = typeof params.details === 'string' ? params.details : '';

  const subject = rawSubject || (rawProduit ? `${dict.quoteSection.prefillItemPrefix} ${rawProduit}` : '');

  return (
    <main className="bg-slate-900 min-h-[calc(100vh-140px)]">
      <CareiQuoteSection
        standalone
        prefilledSubject={subject}
        prefilledDetails={rawDetails}
      />
    </main>
  );
}
