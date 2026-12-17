import { Metadata } from 'next';
import HGFPageContent from '@/components/faq/HGFPageContent';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Questions Fréquentes (FAQ) | CAREI CONTAINERS',
  description:
    'Retrouvez toutes les réponses de CAREI CONTAINERS sur nos conteneurs One Trip, neufs, occasion, réfrigérés, bungalows, tiny homes, dimensions (8 à 40 pieds), livraison grue, paiement et garanties.',
  alternates: {
    canonical: `${SITE_URL}/faq`,
  },
};

export default function FAQPage() {
  return <HGFPageContent />;
}
