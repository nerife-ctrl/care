'use client';

import React from 'react';
import Image from 'next/image';
import {
  CAREI_CATEGORIES,
  formatEuro,
  type CareiCategorySlug,
} from '@/lib/careiCatalog';

interface CareiCategoryBentoProps {
  categoryCounts: Partial<Record<CareiCategorySlug, number>>;
  categoryMinPrices: Partial<Record<CareiCategorySlug, number>>;
  onSelectCategory: (slug: CareiCategorySlug) => void;
}

export default function CareiCategoryBento({
  categoryCounts,
  categoryMinPrices,
  onSelectCategory,
}: CareiCategoryBentoProps) {
  const featured = CAREI_CATEGORIES.filter((c) => c.featured);
  const secondary = CAREI_CATEGORIES.filter((c) => !c.featured);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#EA580C]">
              Nos 6 univers produits
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1120] tracking-tight mt-2">
              Des solutions adaptées à chaque projet
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Stockage industriel, chaîne du froid, chantier modulaire ou transport équestre :
            explorez notre catalogue réel en stock.
          </p>
        </div>

        {/* Top Row: 2 Featured Large Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {featured.map((cat) => {
            const count = categoryCounts[cat.slug] ?? 0;
            const minPrice = categoryMinPrices[cat.slug];
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className="group relative overflow-hidden rounded-2xl bg-[#0B1120] text-left aspect-[16/10] sm:aspect-[16/9] shadow-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-bold text-[#0B1120] shadow-xs tabular-nums">
                    {count} offre{count > 1 ? 's' : ''} en stock
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#EA580C] px-3 py-1 text-xs font-bold text-white shadow-xs tabular-nums">
                    {minPrice ? `À partir de ${formatEuro(minPrice)}` : 'Sur devis'}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                      {cat.tagline}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-md line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md text-white group-hover:bg-[#EA580C] transition">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Row: 4 Structured Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {secondary.map((cat) => {
            const count = categoryCounts[cat.slug] ?? 0;
            const minPrice = categoryMinPrices[cat.slug];
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className="group flex flex-col overflow-hidden rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xl transition text-left focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#0B1120]/85 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 tabular-nums">
                    {count} offre{count > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#0B1120] group-hover:text-[#EA580C] transition">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0B1120] tabular-nums">
                      {minPrice ? `Dès ${formatEuro(minPrice)}` : 'Sur devis'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                      <span>Explorer</span>
                      <svg
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
