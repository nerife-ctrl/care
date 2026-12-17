'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatEuro, type CareiCatalogItem } from '@/lib/careiCatalog';

interface CareiTrailerSpotlightProps {
  trailers: CareiCatalogItem[];
  onRequestQuote: (item: CareiCatalogItem) => void;
}

const HIGHLIGHTS = [
  {
    title: 'Suspensions Pullman 2 & WCF',
    desc: 'Tenue de route irréprochable, absorption des chocs et confort optimal même sur longue distance.',
  },
  {
    title: 'Plancher aluminium garanti',
    desc: 'Châssis galvanisé à chaud et plancher alu imputrescible pour une durabilité maximale.',
  },
  {
    title: 'Garantie constructeur & carte grise',
    desc: 'Modèles neufs et occasions contrôlées, prêts à prendre la route avec documents conformes.',
  },
];

export default function CareiTrailerSpotlight({
  trailers,
  onRequestQuote,
}: CareiTrailerSpotlightProps) {
  // Prefer priced trailers first so cards always display clear pricing & real images
  const pricedTrailers = trailers.filter((t) => t.price > 0);
  const featuredTrailers = (pricedTrailers.length >= 3 ? pricedTrailers : trailers).slice(0, 3);

  return (
    <section
      id="remorques"
      className="py-16 sm:py-20 bg-[#0B1120] text-white relative overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Featured Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                src="/images/carei/cat-remorque.png"
                alt="Vans chevaux et remorques fourgons Cheval Liberté, Debon et Böckmann"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
                    Pôle Transport &amp; Équestre
                  </span>
                  <p className="font-display text-lg font-extrabold text-white">
                    Cheval Liberté, Debon &amp; Böckmann
                  </p>
                </div>
                <span className="rounded-full bg-[#EA580C] px-3.5 py-1.5 text-xs font-bold text-white tabular-nums">
                  {trailers.length} modèles en parc
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Pitch & 3 Highlights */}
          <div className="lg:col-span-6">
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#FB923C]">
              Univers Remorques &amp; Vans
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
              Vans chevaux, fourgons &amp; bennes professionnelles
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              En complément de nos conteneurs maritimes, CAREI propose une sélection dédiée de
              remorques fourgons aérodynamiques, bennes hydrauliques Debon et vans Cheval Liberté &amp;
              Böckmann neufs et d&apos;occasion révisés.
            </p>

            <div className="mt-6 space-y-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl bg-white/5 border border-white/10 p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EA580C] text-white mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Real Flagship Trailer Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredTrailers.map((trailer) => (
            <div
              key={trailer.id}
              className="rounded-2xl bg-slate-900/90 border border-slate-800 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition"
            >
              <div>
                <Link href={`/produkt/${trailer.slug}`} className="relative aspect-[16/10] w-full block bg-slate-800 overflow-hidden">
                  <Image
                    src={trailer.image}
                    alt={trailer.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-slate-950/85 backdrop-blur-xs border border-orange-700/60 px-2.5 py-0.5 text-[11px] font-bold text-orange-300">
                    {trailer.condition}
                  </span>
                  {trailer.year ? (
                    <span className="absolute top-3 right-3 rounded-full bg-white/90 text-slate-950 px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums">
                      {trailer.year}
                    </span>
                  ) : null}
                </Link>

                <div className="p-5 pb-3">
                  <Link href={`/produkt/${trailer.slug}`}>
                    <h3 className="font-display text-base font-extrabold text-white hover:text-orange-300 transition leading-snug line-clamp-2">
                      {trailer.title}
                    </h3>
                  </Link>
                  {trailer.specs.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {trailer.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] text-slate-400 block">Tarif</span>
                  <span className="font-display text-xl font-extrabold text-white tabular-nums">
                    {trailer.price > 0 ? formatEuro(trailer.price) : 'Sur devis'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/produkt/${trailer.slug}`}
                    className="rounded-xl border border-slate-700 hover:border-slate-500 text-slate-200 text-xs font-bold px-3 py-2.5 transition"
                  >
                    Fiche
                  </Link>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(trailer)}
                    className="rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold px-3.5 py-2.5 transition"
                  >
                    Devis
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/shop?category=remorque-cheval"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-300 hover:text-white transition"
          >
            <span>Voir toutes les remorques &amp; vans disponibles ({trailers.length})</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
