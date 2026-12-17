'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CAREI_CATEGORIES,
  formatEuro,
  type CareiCatalogItem,
  type CareiCategorySlug,
  type CareiCondition,
} from '@/lib/careiCatalog';
import type { HeroConditionFilter } from './CareiHero';

interface CareiCatalogSectionProps {
  items: CareiCatalogItem[];
  activeCategory: 'all' | CareiCategorySlug;
  onCategoryChange: (slug: 'all' | CareiCategorySlug) => void;
  conditionFilter: HeroConditionFilter;
  onConditionChange: (val: HeroConditionFilter) => void;
  searchQuery: string;
  maxPriceFilter: string;
  onResetFilters: () => void;
  onRequestQuote: (item: CareiCatalogItem) => void;
}

function getConditionBadgeClasses(condition: CareiCondition): string {
  switch (condition) {
    case 'Neuf':
      return 'bg-emerald-600 text-white';
    case '1er Voyage':
      return 'bg-[#EA580C] text-white';
    case 'Occasion':
    default:
      return 'bg-[#0B1120] text-white';
  }
}

export default function CareiCatalogSection({
  items,
  activeCategory,
  onCategoryChange,
  conditionFilter,
  onConditionChange,
  searchQuery,
  maxPriceFilter,
  onResetFilters,
  onRequestQuote,
}: CareiCatalogSectionProps) {
  const [selectedQuickSpec, setSelectedQuickSpec] = useState<CareiCatalogItem | null>(null);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    conditionFilter !== 'all' ||
    searchQuery.trim() !== '' ||
    maxPriceFilter !== 'all';

  const visibleItems = items.slice(0, 9);

  return (
    <section id="catalogue" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#EA580C]">
              Sélection en stock
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1120] tracking-tight mt-2">
              Catalogue disponible immédiatement
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'Neuf', '1er Voyage', 'Occasion'] as HeroConditionFilter[]).map((cond) => {
              const active = conditionFilter === cond;
              return (
                <button
                  key={cond}
                  type="button"
                  onClick={() => onConditionChange(cond)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                    active
                      ? 'bg-[#0B1120] text-white border-[#0B1120]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cond === 'all' ? 'Tous états' : cond}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap border transition ${
              activeCategory === 'all'
                ? 'bg-[#EA580C] text-white border-[#EA580C] shadow-sm shadow-orange-600/20'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            Tout voir
          </button>
          {CAREI_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onCategoryChange(cat.slug)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap border transition ${
                  active
                    ? 'bg-[#EA580C] text-white border-[#EA580C] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        {/* Active Search / Filter Reset Chip */}
        {hasActiveFilters && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-slate-700">
              <span className="font-bold text-[#0B1120] tabular-nums">
                {items.length} résultat{items.length > 1 ? 's' : ''}
              </span>
              {searchQuery.trim() && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium">
                  Recherche : &laquo; {searchQuery.trim()} &raquo;
                </span>
              )}
              {maxPriceFilter !== 'all' && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium">
                  Budget &le; {formatEuro(Number(maxPriceFilter))}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onResetFilters}
              className="font-bold text-[#EA580C] hover:text-[#C2410C] transition"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Product Grid */}
        {visibleItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xl transition"
              >
                {/* Uniform 4:3 Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-xs ${getConditionBadgeClasses(
                        item.condition
                      )}`}
                    >
                      {item.condition}
                    </span>
                    <span className="rounded-full bg-white/95 backdrop-blur-sm text-[#0B1120] px-2.5 py-1 text-[11px] font-extrabold tabular-nums shadow-xs">
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <span>{item.categoryName}</span>
                      <span className="text-emerald-700">En stock</span>
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#0B1120] mt-1.5 leading-snug line-clamp-2">
                      {item.title}
                    </h3>

                    {/* 3 Technical Spec Tags */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & Dual Actions */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <div className="flex items-baseline justify-between gap-2 mb-4">
                      <div>
                        <span className="text-[11px] font-semibold text-slate-500 block">
                          Prix HT départ dépôt
                        </span>
                        <span className="font-display text-2xl font-extrabold text-[#0B1120] tabular-nums">
                          {formatEuro(item.price)}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {item.dimensions}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {item.isLiveProduct ? (
                        <Link
                          href={`/produkt/${item.slug}`}
                          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2.5 text-xs font-bold text-[#0B1120] transition"
                        >
                          Voir la fiche
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedQuickSpec(item)}
                          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2.5 text-xs font-bold text-[#0B1120] transition"
                        >
                          Voir la fiche
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onRequestQuote(item)}
                        className="inline-flex items-center justify-center rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-3 py-2.5 text-xs font-bold text-white shadow-xs transition"
                      >
                        Devis rapide
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0B1120]">
              Aucune unité ne correspond exactement à ces critères.
            </p>
            <p className="text-sm text-slate-600 mt-1.5">
              Réinitialisez les filtres ou contactez notre équipe à Nîmes pour vérifier nos arrivages.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 inline-flex items-center rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 transition"
            >
              Afficher tout le catalogue
            </button>
          </div>
        )}

        {/* Bottom CTA to Full Shop */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={activeCategory === 'all' ? '/shop' : `/shop?category=${activeCategory}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white font-bold text-sm px-6 py-3.5 shadow-sm transition"
          >
            <span>Explorer tout le catalogue</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Quick Spec Modal for Showcase Items */}
      {selectedQuickSpec && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-spec-title"
          onClick={() => setSelectedQuickSpec(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-slate-100">
              <Image
                src={selectedQuickSpec.image}
                alt={selectedQuickSpec.title}
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedQuickSpec(null)}
                aria-label="Fermer"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-md hover:bg-white transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <span
                className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold ${getConditionBadgeClasses(
                  selectedQuickSpec.condition
                )}`}
              >
                {selectedQuickSpec.condition} • {selectedQuickSpec.year}
              </span>
            </div>

            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                {selectedQuickSpec.categoryName}
              </p>
              <h3 id="quick-spec-title" className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1120] mt-1">
                {selectedQuickSpec.title}
              </h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {selectedQuickSpec.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs">
                <div>
                  <span className="text-slate-500 block">Format</span>
                  <span className="font-bold text-[#0B1120]">{selectedQuickSpec.sizeLabel}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Dimensions extérieures</span>
                  <span className="font-bold text-[#0B1120] tabular-nums">{selectedQuickSpec.dimensions}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Disponibilité</span>
                  <span className="font-bold text-emerald-700">En stock • Livraison 5–10j</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Prix départ dépôt</span>
                  <span className="font-bold text-[#EA580C] text-base tabular-nums">
                    {formatEuro(selectedQuickSpec.price)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const item = selectedQuickSpec;
                    setSelectedQuickSpec(null);
                    onRequestQuote(item);
                  }}
                  className="flex-1 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm py-3 px-5 transition"
                >
                  Demander un devis avec livraison
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedQuickSpec(null)}
                  className="rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm py-3 px-5 transition"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
