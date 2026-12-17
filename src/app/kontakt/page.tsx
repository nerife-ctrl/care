import { Metadata } from 'next';
import ContactPageContent from '@/components/contact/ContactPageContent';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact & Devis | CAREI CONTAINERS',
  description:
    'Contactez CAREI CONTAINERS (Nice, France) au +33 7 54 01 40 68 ou contact@careicontainers.com pour tout devis de conteneur, bungalow modulaire ou remorque.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function KontaktPage() {
  return <ContactPageContent />;
}
