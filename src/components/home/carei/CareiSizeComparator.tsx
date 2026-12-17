'use client';

import React, { useState } from 'react';
import {
  CAREI_SIZE_SPECS,
  formatEuro,
  type CareiSizeSpec,
} from '@/lib/careiCatalog';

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
  const [activeId, setActiveId] = useState<CareiSizeSpec['id']>('20ft');
  const active = CAREI_SIZE_SPECS.find((s) => s.id === activeId) || CAREI_SIZE_SPECS[2];
  const activePrice = sizeMinPrices[active.id] ?? active.startingPrice;

  return (
    <section id="tailles" className="py-16 sm:py-20 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#EA580C]">
              Guide comparatif des dimensions
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1120] tracking-tight mt-2">
              Quel format de conteneur choisir ?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Comparez en un coup d&apos;œil les dimensions ISO, la surface au sol, le volume utile et
            la capacité en palettes Europe.
          </p>
        </div>

        {/* Size Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {CAREI_SIZE_SPECS.map((spec) => {
            const isSelected = spec.id === active.id;
            const tabPrice = sizeMinPrices[spec.id] ?? spec.startingPrice;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => setActiveId(spec.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? 'bg-[#0B1120] text-white border-[#0B1120] shadow-lg'
                    : 'bg-slate-50 text-[#0B1120] border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-extrabold">{spec.shortLabel}</span>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      isSelected ? 'text-[#FB923C]' : 'text-[#EA580C]'
                    }`}
                  >
                    Dès {formatEuro(tabPrice)}
                  </span>
                </div>
                <p className={`text-xs mt-1 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                  {spec.surfaceM2} • {spec.volumeM3}
                </p>
              </button>
            );
          })}
        </div>

        {/* Comparator Detail Card */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Proportional Architectural SVG Schematic */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[260px]">
            <div className="w-full flex items-center justify-between text-xs font-bold text-slate-500 mb-4">
              <span>Schéma proportionnel ISO</span>
              <span className="text-[#EA580C] tabular-nums">{active.extDimensions}</span>
            </div>

            <div className="w-full h-36 flex items-end justify-center px-2">
              <svg
                viewBox="0 0 260 120"
                className="w-full h-full max-w-[280px]"
                aria-label={`Schéma du conteneur ${active.label}`}
              >
                {/* Ground line */}
                <line x1="10" y1="104" x2="250" y2="104" stroke="#CBD5E1" strokeWidth="2" />
                {/* Proportional Container Body */}
                <g
                  transform={`translate(${130 - active.widthRatio * 1.1}, ${104 - active.heightRatio * 1.25})`}
                >
                  <rect
                    width={active.widthRatio * 2.2}
                    height={active.heightRatio * 1.25}
                    rx="4"
                    fill="#0B1120"
                    stroke="#EA580C"
                    strokeWidth="2.5"
                  />
                  {/* Corrugated ribs */}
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
              {active.recommendedUses.map((use) => (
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
                  {active.label}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{active.subtitle}</p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs font-semibold text-slate-500 block">À partir de</span>
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#EA580C] tabular-nums">
                  {formatEuro(activePrice)}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Dimensions ext.</span>
                <span className="text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.extDimensions}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Dimensions int.</span>
                <span className="text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.intDimensions}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Surface au sol</span>
                <span className="text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.surfaceM2}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Volume utile</span>
                <span className="text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.volumeM3}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Poids à vide / Charge</span>
                <span className="text-sm font-bold text-[#0B1120] tabular-nums mt-0.5 block">
                  {active.tareWeight} / {active.maxPayload}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Capacité palettes</span>
                <span className="text-sm font-bold text-[#0B1120] mt-0.5 block">
                  {active.euroPallets}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestSizeQuote(active)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm px-5 py-3 shadow-sm transition"
              >
                <span>Demander un devis pour ce format</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onFilterBySize(active.filterSizeKeyword)}
                className="inline-flex items-center rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-[#0B1120] font-bold text-sm px-5 py-3 transition"
              >
                Voir les {active.shortLabel} disponibles
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
