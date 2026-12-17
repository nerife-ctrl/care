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
    title: 'Suspension Pullman 2',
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
  const featuredTrailers = trailers.slice(0, 3);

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
                alt="Vans chevaux et remorques fourgons Cheval Liberté et Debon"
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
                    Cheval Liberté &amp; Debon
                  </p>
                </div>
                <span className="rounded-full bg-[#EA580C] px-3.5 py-1.5 text-xs font-bold text-white tabular-nums">
                  14 modèles en parc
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
              remorques fourgons aérodynamiques, bennes hydrauliques Debon et vans Cheval Liberté
              neufs et d&apos;occasion révisés.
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

        {/* 3 Compact Trailer Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredTrailers.map((trailer) => (
            <div
              key={trailer.id}
              className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col justify-between hover:border-slate-700 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-orange-950/80 border border-orange-700/60 px-2.5 py-0.5 font-bold text-orange-300">
                    {trailer.condition}
                  </span>
                  <span className="text-slate-400 font-semibold tabular-nums">{trailer.year}</span>
                </div>
                <h3 className="font-display text-base font-extrabold text-white mt-3 leading-snug">
                  {trailer.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">{trailer.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-slate-400 block">Tarif</span>
                  <span className="font-display text-xl font-extrabold text-white tabular-nums">
                    {formatEuro(trailer.price)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestQuote(trailer)}
                  className="rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold px-4 py-2.5 transition"
                >
                  Devis rapide
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/shop?category=remorques"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-300 hover:text-white transition"
          >
            <span>Voir toutes les remorques &amp; vans disponibles</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
