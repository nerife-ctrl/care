import type { Metadata } from 'next';
import CareiQuoteSection from '@/components/home/carei/CareiQuoteSection';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Demander un devis gratuit | CAREI CONTAINERS',
  description:
    'Obtenez un devis personnalisé sous 24h pour vos conteneurs maritimes, isolés, frigorifiques, bungalows modulaires ou remorques avec livraison camion-grue partout en France.',
  alternates: {
    canonical: `${SITE_URL}/demander-un-devis`,
  },
};

export default async function DemanderUnDevisPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; details?: string; produit?: string }>;
}) {
  const params = await searchParams;
  const rawSubject = typeof params.subject === 'string' ? params.subject.trim() : '';
  const rawProduit = typeof params.produit === 'string' ? params.produit.trim() : '';
  const rawDetails = typeof params.details === 'string' ? params.details : '';

  const subject = rawSubject || (rawProduit ? `Devis pour : ${rawProduit}` : '');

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
