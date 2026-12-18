'use client';

import React, { useState } from 'react';
import {
  CAREI_SIZE_SPECS,
  type CareiSizeSpec,
} from '@/lib/careiCatalog';
import { useCareiDict } from '@/i18n/useCareiDict';
import { useCurrency } from '@/components/CurrencyProvider';

interface CareiSizeComparatorProps {
  sizeMinPrices?: Partial<Record<CareiSizeSpec['id'], number>>;
  onRequestSizeQuote: (spec: CareiSizeSpec) => void;
  onFilterBySize: (keyword: string) => void;
}

export default function CareiSizeComparator({
  sizeMinPrices = {},
  onRequestSizeQuote,
  onFilterBySize,
}: CareiSizeComparatorProps) {
  const dict = useCareiDict();
  const sc = dict.sizeComparator;
  const { formatWholePrice } = useCurrency();
  const [activeId, setActiveId] = useState<CareiSizeSpec['id']>('20ft');
  const active = CAREI_SIZE_SPECS.find((s) => s.id === activeId) || CAREI_SIZE_SPECS[2];
  const locSpec = sc.specs[active.id];
  const activePrice = sizeMinPrices[active.id] ?? active.startingPrice;

  return (
    <section id="tailles" className="py-10 sm:py-20 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#EA580C]">
              {sc.eyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1120] tracking-tight mt-1.5 sm:mt-2">
              {sc.title}
            </h2>
          </div>
          <p className="text-xs sm:text-base text-slate-600 max-w-md">{sc.subtitle}</p>
        </div>

        {/* Size Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5 sm:mb-8">
          {CAREI_SIZE_SPECS.map((spec) => {
            const isSelected = spec.id === active.id;
            const tabPrice = sizeMinPrices[spec.id] ?? spec.startingPrice;
            const tabLoc = sc.specs[spec.id];
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => setActiveId(spec.id)}
                className={`rounded-2xl border p-3 sm:p-4 text-left transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B1120] text-white border-[#0B1120] shadow-lg'
                    : 'bg-slate-50 text-[#0B1120] border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2">
                  <span className="font-display text-base sm:text-lg font-extrabold">{tabLoc.shortLabel}</span>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      isSelected ? 'text-[#FB923C]' : 'text-[#EA580C]'
                    }`}
                  >
                    {sc.fromPrefix} {formatWholePrice(tabPrice)}
                  </span>
                </div>
                <p className={`text-[11px] sm:text-xs mt-1 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                  {spec.surfaceM2} • {spec.volumeM3}
                </p>
              </button>
            );
          })}
        </div>

        {/* Comparator Detail Card */}
        <div className="rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200 p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
          {/* Left: Proportional Architectural SVG Schematic */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 flex flex-col items-center justify-center min-h-[190px] sm:min-h-[260px]">
            <div className="w-full flex items-center justify-between text-xs font-bold text-slate-500 mb-3 sm:mb-4">
              <span>{sc.schematicLabel}</span>
              <span className="text-[#EA580C] tabular-nums">{active.extDimensions}</span>
            </div>

            <div className="w-full h-28 sm:h-36 flex items-end justify-center px-2">
              <svg
                viewBox="0 0 260 120"
                className="w-full h-full max-w-[280px]"
                aria-label={locSpec.label}
              >
                <line x1="10" y1="104" x2="250" y2="104" stroke="#CBD5E1" strokeWidth="2" />
                <g transform={`translate(${130 - active.widthRatio * 1.1}, ${104 - active.heightRatio * 1.25})`}>
                  <rect
                    width={active.widthRatio * 2.2}
                    height={active.heightRatio * 1.25}
                    rx="4"
                    fill="#0B1120"
                    stroke="#EA580C"
                    strokeWidth="2.5"
                  />
                  {[0.2, 0.35, 0.5, 0.65, 0.8].map((ratio) => (
                    <line
                      key={ratio}
                      x1={active.widthRatio * 2.2 * ratio}
                      y1="8"
                      x2={active.widthRatio * 2.2 * ratio}
                      y2={active.heightRatio * 1.25 - 8}
                      stroke="#334155"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  ))}
                </g>
              </svg>
            </div>

            <div className="mt-4 w-full flex flex-wrap items-center justify-center gap-2">
              {locSpec.recommendedUses.map((use) => (
                <span
                  key={use}
                  className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700"
                >
                  {use}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Technical Specifications Table + CTA */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1120]">
                  {locSpec.label}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{locSpec.subtitle}</p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs font-semibold text-slate-500 block">{sc.fromPrefix}</span>
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#EA580C] tabular-nums">
                  {formatWholePrice(activePrice)}
                </span>
              </div>
            </div>

            <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
              <div className="rounded-xl bg-white border border-slate-200 p-3 sm:p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">{sc.dimsExt}</span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.extDimensions}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 sm:p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">{sc.dimsInt}</span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.intDimensions}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 sm:p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">{sc.surface}</span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.surfaceM2}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 sm:p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">{sc.volume}</span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.volumeM3}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 sm:p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">{sc.tareMaxPayload}</span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.tareWeight} / {active.maxPayload}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 sm:p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">{sc.euroPallets}</span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1120] mt-0.5 block">
                  {locSpec.euroPallets}
                </span>
              </div>
            </div>

            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onRequestSizeQuote(active)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm px-5 py-3 shadow-sm transition cursor-pointer"
              >
                <span>{sc.requestSizeQuoteBtn}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onFilterBySize(active.filterSizeKeyword)}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-[#0B1120] font-bold text-sm px-5 py-3 transition cursor-pointer"
              >
                {sc.filterStockPrefix} {locSpec.shortLabel} {sc.filterStockSuffix}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
