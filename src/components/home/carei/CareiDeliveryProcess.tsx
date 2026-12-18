'use client';

import React from 'react';
import { DELIVERY_COUNTRIES } from '@/lib/deliveryCountries';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';

export default function CareiDeliveryProcess() {
  const locale = useCareiLocale();
  const dict = useCareiDict();
  const d = dict.delivery;

  return (
    <section id="livraison" className="py-10 sm:py-20 bg-slate-50 border-b border-slate-200/80 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-12">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#EA580C]">
              {d.eyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1120] tracking-tight mt-1.5 sm:mt-2">
              {d.title}
            </h2>
          </div>
          <p className="text-xs sm:text-base text-slate-600 max-w-md">{d.subtitle}</p>
        </div>

        {/* 4 Steps Timeline (swipeable on mobile) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {d.steps.map((item) => (
            <div
              key={item.step}
              className="min-w-[78vw] max-w-[300px] snap-start sm:min-w-0 sm:max-w-none shrink-0 sm:shrink rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                  <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#0B1120] font-display text-sm font-extrabold text-white tabular-nums">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-slate-200 ml-3" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B1120]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* European Delivery Coverage Showcase */}
        <div className="mt-6 sm:mt-8 rounded-2xl bg-[#0B1120] text-white border border-slate-800 p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
            <div>
              <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#FB923C]">
                {d.europeEyebrow}
              </span>
              <h3 className="font-display text-lg sm:text-2xl font-extrabold text-white mt-1">
                {d.europeTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">{d.europeSubtitle}</p>
          </div>
          <ul className="flex flex-wrap gap-2 sm:gap-2.5">
            {DELIVERY_COUNTRIES.map((country) => (
              <li
                key={country.code}
                className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs sm:text-sm font-semibold text-white"
              >
                <span className="inline-flex h-5 min-w-[26px] items-center justify-center rounded-md bg-[#EA580C]/20 text-[#FB923C] text-[10px] font-extrabold tracking-wider px-1.5">
                  {country.code}
                </span>
                <span>{country.labels[locale]}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Checklist Banner */}
        <div className="mt-6 sm:mt-8 rounded-2xl bg-white border border-slate-200 p-4 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div className="max-w-md">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
              {d.checklistEyebrow}
            </span>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1120] mt-1">
              {d.checklistTitle}
            </h3>
          </div>
          <ul className="grid grid-cols-1 gap-2.5 flex-1">
            {d.checklist.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <svg
                  className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
