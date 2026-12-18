'use client';

import React from 'react';
import { type CareiReviewItem } from '@/lib/careiCatalog';
import { useCareiDict } from '@/i18n/useCareiDict';

interface CareiTestimonialsProps {
  reviews: CareiReviewItem[];
}

export default function CareiTestimonials({ reviews }: CareiTestimonialsProps) {
  const dict = useCareiDict();
  const tm = dict.testimonials;

  const isFallbackSet = reviews.length > 0 && reviews[0]?.id === 'rev-1';
  const displayedReviews = isFallbackSet ? tm.fallbackReviews : reviews.slice(0, 4);

  return (
    <section className="py-10 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-10">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#EA580C]">
              {tm.eyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1120] tracking-tight mt-1.5 sm:mt-2">
              {tm.title}
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-2.5 sm:py-3 shrink-0 self-start md:self-auto">
            <div className="flex items-center gap-0.5 text-[#EA580C]" aria-label={tm.ratingAria}>
              {[0, 1, 2, 3, 4].map((star) => (
                <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <div className="text-xs">
              <span className="font-extrabold text-[#0B1120] tabular-nums">{tm.ratingValue}</span>
              <span className="text-slate-500 ml-1">• {tm.verifiedClients}</span>
            </div>
          </div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {displayedReviews.map((rev) => (
            <article
              key={rev.id}
              className="min-w-[82vw] max-w-[320px] snap-center md:min-w-0 md:max-w-none shrink-0 md:shrink rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#EA580C] mb-3">
                  {Array.from({ length: Math.max(1, Math.min(5, rev.rating)) }).map((_, idx) => (
                    <svg key={idx} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80">
                <p className="text-sm font-bold text-[#0B1120]">{rev.author}</p>
                <p className="text-xs text-slate-500 mt-0.5">{rev.companyOrCity}</p>
                <p className="text-[11px] font-semibold text-[#EA580C] mt-1.5">{rev.productLabel}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
