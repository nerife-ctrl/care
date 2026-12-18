'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import CareiHero, { type HeroConditionFilter } from './CareiHero';
import CareiTrustBar from './CareiTrustBar';
import CareiCategoryBento from './CareiCategoryBento';
import CareiCatalogSection from './CareiCatalogSection';
import CareiSizeComparator from './CareiSizeComparator';
import CareiTrailerSpotlight from './CareiTrailerSpotlight';
import CareiDeliveryProcess from './CareiDeliveryProcess';
import CareiTestimonials from './CareiTestimonials';
import {
  type CareiCatalogItem,
  type CareiCategorySlug,
  type CareiReviewItem,
  type CareiSizeSpec,
} from '@/lib/careiCatalog';
import { localizePath } from '@/i18n/config';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';
import { useCurrency } from '@/components/CurrencyProvider';

interface CareiLandingClientProps {
  catalogItems: CareiCatalogItem[];
  categoryCounts: Partial<Record<CareiCategorySlug, number>>;
  categoryMinPrices: Partial<Record<CareiCategorySlug, number>>;
  sizeMinPrices: Partial<Record<CareiSizeSpec['id'], number>>;
  reviews: CareiReviewItem[];
  totalUnitsCount: number;
}

export default function CareiLandingClient({
  catalogItems,
  categoryCounts,
  categoryMinPrices,
  sizeMinPrices,
  reviews,
  totalUnitsCount,
}: CareiLandingClientProps) {
  const router = useRouter();
  const locale = useCareiLocale();
  const dict = useCareiDict();
  const { formatWholePrice } = useCurrency();

  const [conditionFilter, setConditionFilter] = useState<HeroConditionFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CareiCategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPriceFilter, setMaxPriceFilter] = useState('all');

  const scrollToElement = (id: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const maxBudget = maxPriceFilter !== 'all' ? Number(maxPriceFilter) : null;

    return catalogItems.filter((item) => {
      if (categoryFilter !== 'all' && item.categorySlug !== categoryFilter) {
        return false;
      }
      if (conditionFilter !== 'all' && item.condition !== conditionFilter) {
        return false;
      }
      if (maxBudget !== null && (item.price <= 0 || item.price > maxBudget)) {
        return false;
      }
      if (q) {
        const haystack = [
          item.title,
          item.categoryName,
          item.condition,
          item.sizeLabel,
          item.description,
          item.brand || '',
          ...item.specs,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [catalogItems, categoryFilter, conditionFilter, searchQuery, maxPriceFilter]);

  const trailerItems = useMemo(
    () => catalogItems.filter((item) => item.categorySlug === 'remorques'),
    [catalogItems]
  );

  const hasAccessoires = useMemo(
    () => catalogItems.some((item) => item.categorySlug === 'accessoires'),
    [catalogItems]
  );

  const handleSelectCategoryFromBento = (slug: CareiCategorySlug) => {
    setCategoryFilter(slug);
    scrollToElement('catalogue');
  };

  const handleFilterBySize = (keyword: string) => {
    setCategoryFilter('all');
    setConditionFilter('all');
    setMaxPriceFilter('all');
    setSearchQuery(keyword);
    scrollToElement('catalogue');
  };

  const handleResetFilters = () => {
    setCategoryFilter('all');
    setConditionFilter('all');
    setSearchQuery('');
    setMaxPriceFilter('all');
  };

  const handleRequestItemQuote = (item: CareiCatalogItem) => {
    const q = dict.quoteSection;
    const locCategory = dict.categories[item.categorySlug]?.name || item.categoryName;
    const locCondition = dict.catalog.conditionLabels[item.condition] || item.condition;
    const subject = `${q.prefillItemPrefix} ${item.title}`;
    const details = q.prefillItemBody
      .replace('{title}', item.title)
      .replace('{category}', locCategory)
      .replace('{condition}', locCondition)
      .replace('{year}', item.year ? ` (${item.year})` : '')
      .replace('{price}', item.price > 0 ? `${formatWholePrice(item.price)}` : dict.catalog.onQuote);

    const params = new URLSearchParams({ subject, details });
    router.push(localizePath(`/demander-un-devis?${params.toString()}`, locale));
  };

  const handleRequestSizeQuote = (spec: CareiSizeSpec) => {
    const q = dict.quoteSection;
    const locSpec = dict.sizeComparator.specs[spec.id];
    const subject = `${q.prefillSizePrefix} ${locSpec.label}`;
    const details = q.prefillSizeBody
      .replace('{label}', locSpec.label)
      .replace('{dims}', spec.extDimensions)
      .replace('{surface}', spec.surfaceM2)
      .replace('{volume}', spec.volumeM3);

    const params = new URLSearchParams({ subject, details });
    router.push(localizePath(`/demander-un-devis?${params.toString()}`, locale));
  };

  const banner = dict.landingQuoteBanner;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <CareiHero
        conditionFilter={conditionFilter}
        setConditionFilter={setConditionFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        maxPriceFilter={maxPriceFilter}
        setMaxPriceFilter={setMaxPriceFilter}
        onSearchSubmit={() => scrollToElement('catalogue')}
        totalUnitsCount={totalUnitsCount}
      />

      <CareiTrustBar />

      <CareiCategoryBento
        categoryCounts={categoryCounts}
        categoryMinPrices={categoryMinPrices}
        onSelectCategory={handleSelectCategoryFromBento}
      />

      <CareiCatalogSection
        items={filteredItems}
        hasAccessoires={hasAccessoires}
        activeCategory={categoryFilter}
        onCategoryChange={setCategoryFilter}
        conditionFilter={conditionFilter}
        onConditionChange={setConditionFilter}
        searchQuery={searchQuery}
        maxPriceFilter={maxPriceFilter}
        onResetFilters={handleResetFilters}
        onRequestQuote={handleRequestItemQuote}
      />

      <CareiSizeComparator
        sizeMinPrices={sizeMinPrices}
        onRequestSizeQuote={handleRequestSizeQuote}
        onFilterBySize={handleFilterBySize}
      />

      <CareiTrailerSpotlight
        trailers={trailerItems}
        onRequestQuote={handleRequestItemQuote}
      />

      <CareiDeliveryProcess />

      <CareiTestimonials reviews={reviews} />

      <section
        id="devis-express"
        className="py-10 sm:py-16 bg-[#0B1120] text-white border-t border-slate-800/80 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-slate-900/90 border border-slate-800 p-5 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8 shadow-2xl">
            <div className="max-w-2xl space-y-2.5 sm:space-y-3">
              <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#FB923C]">
                {banner.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                {banner.title}
              </h2>
              <p className="text-xs sm:text-base text-slate-300 leading-relaxed">
                {banner.subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                href={localizePath('/demander-un-devis', locale)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm px-6 py-3.5 shadow-lg shadow-orange-600/25 transition whitespace-nowrap"
              >
                <span>{banner.ctaButton}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a
                href="tel:+33754014068"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm px-5 py-4 transition whitespace-nowrap"
              >
                <svg className="w-4 h-4 text-[#FB923C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>+33 7 54 01 40 68</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
