'use client';

import React from 'react';
import Image from 'next/image';
import {
  CAREI_CATEGORIES,
  type CareiCategorySlug,
  type CareiCondition,
} from '@/lib/careiCatalog';
import { useCareiDict } from '@/i18n/useCareiDict';
import { useCurrency } from '@/components/CurrencyProvider';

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
  const dict = useCareiDict();
  const h = dict.hero;
  const { currency, formatWholePrice } = useCurrency();

  const conditionTabs: Array<{ value: HeroConditionFilter; label: string }> = [
    { value: 'all', label: h.conditionTabs.all },
    { value: 'Neuf', label: h.conditionTabs.neuf },
    { value: '1er Voyage', label: h.conditionTabs.oneTrip },
    { value: 'Occasion', label: h.conditionTabs.occasion },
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
          alt="CAREI CONTAINERS"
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
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-9 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-xs font-bold tracking-wider uppercase text-orange-300 mb-4 sm:mb-6 animate-hero-tag">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span>{h.eyebrow}</span>
          </div>

          {/* Display H1 */}
          <h1 className="font-display text-[28px] sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] sm:leading-[1.08] text-white animate-hero-title">
            {h.titleStart}
            <span className="text-[#FB923C]">{h.titleAccent}</span>
          </h1>

          {/* Subheading */}
          <p className="mt-3 sm:mt-5 text-[13.5px] sm:text-lg text-slate-300 leading-relaxed max-w-2xl line-clamp-3 sm:line-clamp-none animate-hero-subtitle">
            {h.subtitle}
          </p>
        </div>

        {/* Elevated Search & Filter Card */}
        <div className="mt-6 sm:mt-10 max-w-5xl rounded-2xl bg-white p-3 sm:p-4 shadow-2xl shadow-black/40 border border-slate-200/80 text-slate-900 animate-hero-price">
          {/* Condition Segmented Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
            <div className="grid grid-cols-4 sm:inline-flex w-full sm:w-auto items-center gap-1 sm:gap-1.5 bg-slate-100 p-1 rounded-xl">
              {conditionTabs.map((tab) => {
                const active = conditionFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setConditionFilter(tab.value)}
                    className={`px-1.5 sm:px-3.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-[13px] font-bold text-center whitespace-nowrap transition cursor-pointer ${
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
              {totalUnitsCount}+ {h.unitsAvailableSuffix}
            </span>
          </div>

          {/* Search Inputs Row */}
          <form onSubmit={handleSubmit} className="grid grid-cols-2 lg:grid-cols-12 gap-2 sm:gap-2.5">
            <div className="col-span-2 lg:col-span-4 relative">
              <label htmlFor="carei-hero-search" className="sr-only">
                {h.searchLabel}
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
                placeholder={h.searchPlaceholder}
                className="w-full h-11 sm:h-12 pl-10 pr-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
              />
            </div>

            <div className="col-span-1 lg:col-span-3">
              <label htmlFor="carei-hero-category" className="sr-only">
                {h.categoryLabel}
              </label>
              <select
                id="carei-hero-category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'all' | CareiCategorySlug)}
                className="w-full h-11 sm:h-12 px-2.5 sm:px-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
              >
                <option value="all">{h.allCategoriesOption}</option>
                {CAREI_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {dict.categories[cat.slug]?.name || cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-1 lg:col-span-3">
              <label htmlFor="carei-hero-budget" className="sr-only">
                {h.budgetLabel}
              </label>
              <select
                id="carei-hero-budget"
                value={maxPriceFilter}
                onChange={(e) => setMaxPriceFilter(e.target.value)}
                className="w-full h-11 sm:h-12 px-2.5 sm:px-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
              >
                <option value="all">{h.allBudgetsOption}</option>
                <option value="2000">
                  {currency === 'EUR' ? h.maxBudgetUnder2k : `≤ ${formatWholePrice(2000)}`}
                </option>
                <option value="3500">
                  {currency === 'EUR' ? h.maxBudgetUnder3500 : `≤ ${formatWholePrice(3500)}`}
                </option>
                <option value="6000">
                  {currency === 'EUR' ? h.maxBudgetUnder6k : `≤ ${formatWholePrice(6000)}`}
                </option>
                <option value="12000">
                  {currency === 'EUR' ? h.maxBudgetUnder12k : `≤ ${formatWholePrice(12000)}`}
                </option>
              </select>
            </div>

            <div className="col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full h-11 sm:h-12 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm px-5 flex items-center justify-center shadow-sm shadow-orange-600/25 transition cursor-pointer"
              >
                <span>{h.searchBtn}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Trust Metrics Strip */}
        <div className="mt-7 sm:mt-10 pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 max-w-5xl animate-hero-btn">
          {h.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white/5 border border-white/10 p-3 sm:p-0 sm:bg-transparent sm:border-0"
            >
              <p className="font-display text-xl sm:text-3xl font-extrabold text-white tabular-nums">
                {metric.isDynamicCount ? `${totalUnitsCount}+` : metric.value}
              </p>
              <p className="text-[11px] sm:text-sm text-slate-400 mt-1">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
