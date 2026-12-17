'use client';

import React, { useMemo, useState } from 'react';
import CareiHero, { type HeroConditionFilter } from './CareiHero';
import CareiTrustBar from './CareiTrustBar';
import CareiCategoryBento from './CareiCategoryBento';
import CareiCatalogSection from './CareiCatalogSection';
import CareiSizeComparator from './CareiSizeComparator';
import CareiTrailerSpotlight from './CareiTrailerSpotlight';
import CareiDeliveryProcess from './CareiDeliveryProcess';
import CareiTestimonials from './CareiTestimonials';
import CareiQuoteSection from './CareiQuoteSection';
import {
  formatEuro,
  type CareiCatalogItem,
  type CareiCategorySlug,
  type CareiReviewItem,
  type CareiSizeSpec,
} from '@/lib/careiCatalog';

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
  const [conditionFilter, setConditionFilter] = useState<HeroConditionFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CareiCategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPriceFilter, setMaxPriceFilter] = useState('all');

  const [quoteSubject, setQuoteSubject] = useState('');
  const [quoteDetails, setQuoteDetails] = useState('');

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
    setQuoteSubject(`Devis pour : ${item.title}`);
    setQuoteDetails(
      `Bonjour,\nJe souhaite recevoir un devis (avec option livraison) pour :\n- Modèle : ${item.title}\n- Catégorie : ${item.categoryName}\n- État : ${item.condition}${item.year ? ` (${item.year})` : ''}\n- Tarif affiché : ${item.price > 0 ? `${formatEuro(item.price)} HT` : 'Sur devis'}`
    );
    scrollToElement('devis-express');
  };

  const handleRequestSizeQuote = (spec: CareiSizeSpec) => {
    setQuoteSubject(`Devis conteneur format ${spec.label}`);
    setQuoteDetails(
      `Bonjour,\nJe souhaite recevoir un devis pour un conteneur format ${spec.label} (${spec.extDimensions}, ${spec.surfaceM2} / ${spec.volumeM3}) avec livraison.`
    );
    scrollToElement('devis-express');
  };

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

      <CareiQuoteSection
        prefilledSubject={quoteSubject}
        prefilledDetails={quoteDetails}
      />
    </div>
  );
}
