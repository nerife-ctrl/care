'use client';

import React from 'react';
import Image from 'next/image';
import {
  CAREI_CATEGORIES,
  type CareiCategorySlug,
  type CareiCondition,
} from '@/lib/careiCatalog';

export type HeroConditionFilter = 'all' | CareiCondition;

interface CareiHeroProps {
  conditionFilter: HeroConditionFilter;
  setConditionFilter: (val: HeroConditionFilter) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  categoryFilter: 'all' | CareiCategorySlug;
  setCategoryFilter: (val: 'all' | CareiCategorySlug) => void;
  maxPriceFilter: string;
  setMaxPriceFilter: (val: string) => void;
  onSearchSubmit: () => void;
  totalUnitsCount: number;
}

export default function CareiHero({
  conditionFilter,
  setConditionFilter,
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  maxPriceFilter,
  setMaxPriceFilter,
  onSearchSubmit,
  totalUnitsCount,
}: CareiHeroProps) {
  const conditionTabs: Array<{ value: HeroConditionFilter; label: string }> = [
    { value: 'all', label: 'Tous' },
    { value: 'Neuf', label: 'Neuf' },
    { value: '1er Voyage', label: '1er Voyage' },
    { value: 'Occasion', label: 'Occasion' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative overflow-hidden bg-[#0B1120] text-white">
      {/* Background Architectural Depot Photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/carei/hero-depot.png"
          alt="Dépôt logistique de conteneurs CAREI CONTAINERS en France"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/95 via-[#0B1120]/82 to-[#0B1120]/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/40"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-orange-300 mb-6 animate-hero-tag">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span>STOCK PERMANENT EN FRANCE • DEPUIS 2011</span>
          </div>

          {/* Display H1 */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white animate-hero-title">
            Vos conteneurs, bungalows &amp; remorques{' '}
            <span className="text-[#FB923C]">livrés prêts à l&apos;emploi.</span>
          </h1>

          {/* Subheading */}
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl animate-hero-subtitle">
            Conteneurs maritimes ISO &amp; CSC, isolés, frigorifiques, offshores DNV, bungalows
            modulaires et remorques Cheval Liberté / Debon. Livraison avec camion-grue partout en
            France pour professionnels et particuliers.
          </p>
        </div>

        {/* Elevated Search & Filter Card */}
        <div className="mt-8 sm:mt-10 max-w-5xl rounded-2xl bg-white p-3 sm:p-4 shadow-2xl shadow-black/40 border border-slate-200/80 text-slate-900 animate-hero-price">
          {/* Condition Segmented Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
            <div className="inline-flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              {conditionTabs.map((tab) => {
                const active = conditionFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setConditionFilter(tab.value)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-bold transition ${
                      active
                        ? 'bg-[#0B1120] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-slate-500 hidden sm:inline">
              {totalUnitsCount}+ unités contrôlées disponibles en parc
            </span>
          </div>

          {/* Search Inputs Row */}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5">
            <div className="lg:col-span-4 relative">
              <label htmlFor="carei-hero-search" className="sr-only">
                Que recherchez-vous ?
              </label>
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                id="carei-hero-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ex: 20 pieds, High Cube, frigo, Debon..."
                className="w-full h-12 pl-10 pr-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
              />
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="carei-hero-category" className="sr-only">
                Catégorie
              </label>
              <select
                id="carei-hero-category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'all' | CareiCategorySlug)}
                className="w-full h-12 px-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
              >
                <option value="all">Toutes les catégories</option>
                {CAREI_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="carei-hero-budget" className="sr-only">
                Budget maximum
              </label>
              <select
                id="carei-hero-budget"
                value={maxPriceFilter}
                onChange={(e) => setMaxPriceFilter(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
              >
                <option value="all">Tous les budgets</option>
                <option value="2000">Jusqu&apos;à 2 000 €</option>
                <option value="3500">Jusqu&apos;à 3 500 €</option>
                <option value="6000">Jusqu&apos;à 6 000 €</option>
                <option value="12000">Jusqu&apos;à 12 000 €</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm px-5 flex items-center justify-center gap-2 shadow-sm shadow-orange-600/25 transition"
              >
                <span>Rechercher</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Trust Metrics Strip */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl animate-hero-btn">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {totalUnitsCount}+
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">Unités disponibles en stock</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              5 à 10 j
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">Livraison camion-grue France</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              ISO &amp; CSC
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">Qualité &amp; étanchéité certifiées</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Depuis 2011
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">Basé à Nîmes • Pro &amp; Particuliers</p>
          </div>
        </div>
      </div>
    </section>
  );
}
