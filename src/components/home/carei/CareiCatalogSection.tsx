'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CAREI_CATEGORIES,
  type CareiCatalogItem,
  type CareiCategorySlug,
  type CareiCondition,
} from '@/lib/careiCatalog';
import type { HeroConditionFilter } from './CareiHero';
import { localizePath } from '@/i18n/config';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';
import { useCurrency } from '@/components/CurrencyProvider';

interface CareiCatalogSectionProps {
  items: CareiCatalogItem[];
  hasAccessoires: boolean;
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
  hasAccessoires,
  activeCategory,
  onCategoryChange,
  conditionFilter,
  onConditionChange,
  searchQuery,
  maxPriceFilter,
  onResetFilters,
  onRequestQuote,
}: CareiCatalogSectionProps) {
  const locale = useCareiLocale();
  const dict = useCareiDict();
  const c = dict.catalog;
  const { formatWholePrice } = useCurrency();
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    setVisibleCount(9);
  }, [activeCategory, conditionFilter, searchQuery, maxPriceFilter]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    conditionFilter !== 'all' ||
    searchQuery.trim() !== '' ||
    maxPriceFilter !== 'all';

  const visibleItems = items.slice(0, visibleCount);
  const remainingCount = Math.max(0, items.length - visibleItems.length);

  const activeCategoryMeta = CAREI_CATEGORIES.find((cat) => cat.slug === activeCategory);
  const shopHref =
    activeCategory === 'all'
      ? '/shop'
      : activeCategory === 'accessoires'
        ? '/shop?category=accessoires'
        : `/shop?category=${activeCategoryMeta?.dbShopSlug || activeCategory}`;

  return (
    <section id="catalogue" className="py-10 sm:py-20 bg-slate-50 border-y border-slate-200/80 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3.5 sm:gap-4 mb-5 sm:mb-8">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#EA580C]">
              {c.eyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1120] tracking-tight mt-1.5 sm:mt-2">
              {c.title}
            </h2>
          </div>

          <div className="flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-1.5 sm:gap-2 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap">
            {(['all', 'Neuf', '1er Voyage', 'Occasion'] as HeroConditionFilter[]).map((cond) => {
              const active = conditionFilter === cond;
              const condLabel = cond === 'all' ? c.allConditionsLabel : c.conditionLabels[cond];
              return (
                <button
                  key={cond}
                  type="button"
                  onClick={() => onConditionChange(cond)}
                  className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-[#0B1120] text-white border-[#0B1120]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {condLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2.5 sm:pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 mb-5 sm:mb-6">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#EA580C] text-white border-[#EA580C] shadow-sm shadow-orange-600/20'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            {c.allUniversesTab}
          </button>
          {CAREI_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.slug;
            const shortName = dict.categories[cat.slug]?.shortName || cat.shortName;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onCategoryChange(cat.slug)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                  active
                    ? 'bg-[#EA580C] text-white border-[#EA580C] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {shortName}
              </button>
            );
          })}
          {hasAccessoires && (
            <button
              type="button"
              onClick={() => onCategoryChange('accessoires')}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                activeCategory === 'accessoires'
                  ? 'bg-[#EA580C] text-white border-[#EA580C] shadow-sm shadow-orange-600/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {c.accessoriesTab}
            </button>
          )}
        </div>

        {/* Active Search / Filter Reset Chip */}
        {hasActiveFilters && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-slate-700">
              <span className="font-bold text-[#0B1120] tabular-nums">
                {items.length} {items.length === 1 ? c.resultSingular : c.resultPlural}
              </span>
              {searchQuery.trim() && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium">
                  {c.searchFilterPrefix} &laquo; {searchQuery.trim()} &raquo;
                </span>
              )}
              {maxPriceFilter !== 'all' && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium">
                  {c.budgetFilterPrefix} {formatWholePrice(Number(maxPriceFilter))}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onResetFilters}
              className="font-bold text-[#EA580C] hover:text-[#C2410C] transition cursor-pointer"
            >
              {c.resetFilters}
            </button>
          </div>
        )}

        {/* Product Grid */}
        {visibleItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {visibleItems.map((item) => {
              const locCategoryName = dict.categories[item.categorySlug]?.name || item.categoryName;
              const locCond = c.conditionLabels[item.condition] || item.condition;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xl transition"
                >
                  <Link
                    href={localizePath(`/produkt/${item.slug}`, locale)}
                    className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-slate-100 block"
                  >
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
                        {locCond}
                      </span>
                      {item.year ? (
                        <span className="rounded-full bg-white/95 backdrop-blur-sm text-[#0B1120] px-2.5 py-1 text-[11px] font-extrabold tabular-nums shadow-xs">
                          {item.year}
                        </span>
                      ) : null}
                    </div>
                  </Link>

                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <span>{locCategoryName}</span>
                        <span className="text-emerald-700">{c.inStock}</span>
                      </div>
                      <Link href={localizePath(`/produkt/${item.slug}`, locale)} className="block">
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B1120] group-hover:text-[#EA580C] transition mt-1.5 leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                      </Link>

                      {item.specs.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.specs.map((spec) => (
                            <span
                              key={spec}
                              className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-slate-100">
                      <div className="flex items-baseline justify-between gap-2 mb-3.5 sm:mb-4">
                        <div>
                          <span className="text-[11px] font-semibold text-slate-500 block">
                            {item.price > 0 ? c.priceExclVat : c.pricingLabel}
                          </span>
                          <span className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1120] tabular-nums">
                            {item.price > 0 ? formatWholePrice(item.price) : c.onQuote}
                          </span>
                        </div>
                        {item.dimensions ? (
                          <span className="text-xs font-medium text-slate-500 tabular-nums">
                            {item.dimensions}
                          </span>
                        ) : null}
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <Link
                          href={localizePath(`/produkt/${item.slug}`, locale)}
                          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2.5 text-xs font-bold text-[#0B1120] transition"
                        >
                          {c.viewDetails}
                        </Link>
                        <button
                          type="button"
                          onClick={() => onRequestQuote(item)}
                          className="inline-flex items-center justify-center rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-3 py-2.5 text-xs font-bold text-white shadow-xs transition cursor-pointer"
                        >
                          {c.quickQuote}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0B1120]">{c.emptyTitle}</p>
            <p className="text-sm text-slate-600 mt-1.5">{c.emptySubtitle}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 inline-flex items-center rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 transition cursor-pointer"
            >
              {c.showAllBtn}
            </button>
          </div>
        )}

        {/* Bottom Pagination + Full Shop Link */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          {remainingCount > 0 && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 9)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-[#0B1120] font-bold text-sm px-6 py-3.5 shadow-2xs transition cursor-pointer"
            >
              <span>
                {c.loadMorePrefix} {Math.min(9, remainingCount)}{' '}
                {Math.min(9, remainingCount) === 1 ? c.loadMoreUnitSingular : c.loadMoreUnitPlural}
              </span>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                ({remainingCount} {remainingCount === 1 ? c.remainingSingular : c.remainingPlural})
              </span>
            </button>
          )}
          <Link
            href={localizePath(shopHref, locale)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white font-bold text-sm px-6 py-3.5 shadow-sm transition"
          >
            <span>
              {c.exploreAllBtn} ({items.length})
            </span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
