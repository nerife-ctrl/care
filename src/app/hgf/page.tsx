import { Metadata } from 'next';
import HGFPageContent from '@/components/faq/HGFPageContent';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Questions Fréquentes (FAQ) | CAREI CONTAINERS',
  description:
    'FAQ complète CAREI CONTAINERS : dimensions des conteneurs 8, 9, 10, 20, 30 et 40 pieds, livraison camion-grue en France et en Europe, paiement, achat HT et garanties.',
  alternates: {
    canonical: `${SITE_URL}/faq`,
  },
};

export default function HGFPage() {
  return <HGFPageContent />;
}
