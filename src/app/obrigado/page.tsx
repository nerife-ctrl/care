import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getSettings } from '@/actions/settings';
import ThankYouContent from '../thank-you/ThankYouContent';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Merci pour votre inscription | CAREI CONTAINERS',
  description: 'Votre inscription a bien été enregistrée chez CAREI CONTAINERS.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: '/thank-you',
  },
};

export default async function ObrigadoPage() {
  const settings = await getSettings();

  return (
    <Suspense
      fallback={
        <div className="w-full bg-[#FAF7F2] py-20 px-4 flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ThankYouContent initialSettings={settings} />
    </Suspense>
  );
}
