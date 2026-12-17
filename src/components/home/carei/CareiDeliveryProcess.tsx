import React from 'react';
import { CAREI_DELIVERY_STEPS } from '@/lib/careiCatalog';

const SITE_CHECKLIST = [
  'Accès poids lourd dégagé (largeur min. 3 m, hauteur libre 4,20 m)',
  'Sol stabilisé et plan (enrobé, béton, grave compactée ou 4 plots béton aux coins)',
  'Positionnement au centimètre près par bras de grue latéral jusqu’à 6 m du camion',
];

export default function CareiDeliveryProcess() {
  return (
    <section id="livraison" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#EA580C]">
              Logistique &amp; mise en place
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1120] tracking-tight mt-2">
              De la commande à la pose sur votre terrain
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Nous gérons le transport routier, le déchargement par camion-grue et la vérification
            technique avant départ.
          </p>
        </div>

        {/* 4 Steps Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAREI_DELIVERY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1120] font-display text-sm font-extrabold text-white tabular-nums">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-slate-200 ml-3" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0B1120]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Checklist Banner */}
        <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-md">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
              Préparer votre livraison
            </span>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1120] mt-1">
              3 vérifications simples avant l&apos;arrivée du camion-grue
            </h3>
          </div>
          <ul className="grid grid-cols-1 gap-2.5 flex-1">
            {SITE_CHECKLIST.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <svg
                  className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
