import { Metadata } from 'next';
import ContactPageContent from '@/components/contact/ContactPageContent';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact & Devis | CAREI CONTAINERS',
  description:
    'Contactez CAREI CONTAINERS au 20 Rue Lamartine, 06000 Nice, par téléphone au +33 7 54 01 40 68 ou par e-mail sur contact@careicontainers.com pour vos conteneurs, bungalows et remorques.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
