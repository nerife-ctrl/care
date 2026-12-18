'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { safeJsonLd } from '@/lib/security';
import { localizePath } from '@/i18n/config';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';
import type { FaqTopic } from '@/i18n/dictionaries/types';

export default function HGFPageContent() {
  const locale = useCareiLocale();
  const dict = useCareiDict();
  const faq = dict.faq;

  const [activeTopic, setActiveTopic] = useState<'all' | FaqTopic>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>(['one-trip', 'personnalisation']);

  const topicLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const t of faq.topics) {
      map[t.id] = t.label;
    }
    return map;
  }, [faq.topics]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faq.items.filter((item) => {
      if (activeTopic !== 'all' && item.topic !== activeTopic) return false;
      if (q) {
        const tLabel = (topicLabelMap[item.topic] || '').toLowerCase();
        return (
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q) ||
          tLabel.includes(q)
        );
      }
      return true;
    });
  }, [activeTopic, searchQuery, faq.items, topicLabelMap]);

  const midpoint = Math.ceil(filteredItems.length / 2);
  const leftItems = filteredItems.slice(0, midpoint);
  const rightItems = filteredItems.slice(midpoint);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const renderItem = (item: (typeof faq.items)[number]) => {
    const isOpen = openIds.includes(item.id);
    return (
      <div
        key={item.id}
        className={`rounded-2xl transition-all duration-200 border bg-white ${
          isOpen
            ? 'border-[#EA580C] shadow-md shadow-orange-600/5'
            : 'border-slate-200 hover:border-slate-300'
        }`}
      >
        <button
          type="button"
          onClick={() => toggleItem(item.id)}
          aria-expanded={isOpen}
          className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 cursor-pointer"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#EA580C] block mb-1">
              {topicLabelMap[item.topic] || item.topic}
            </span>
            <span className="text-sm sm:text-[15px] font-bold text-[#0B1120] leading-snug block">
              {item.question}
            </span>
          </div>
          <span
            className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
              isOpen ? 'bg-[#EA580C] text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>

        {isOpen && (
          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            <p className="pt-3">{item.answer}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />

      {/* Dark Architectural Hero Banner + Live Search */}
      <section className="bg-[#0B1120] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] uppercase text-orange-300">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span>{faq.badge}</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4">
            {faq.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            {faq.subtitle}
          </p>

          {/* Live Search Input */}
          <div className="mt-7 max-w-xl mx-auto relative">
            <svg
              className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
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
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={faq.searchPlaceholder}
              className="w-full h-12 pl-12 pr-20 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-slate-900 px-2 py-1 rounded bg-slate-100 cursor-pointer"
              >
                {faq.clearSearch}
              </button>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Topic Filter Pills */}
        <div className="flex flex-nowrap items-center md:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 mb-8">
          {faq.topics.map((topic) => {
            const active = activeTopic === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveTopic(topic.id)}
                className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-[#EA580C] text-white border-[#EA580C] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {topic.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Balanced Accordion Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-start">
            <div className="space-y-3.5">{leftItems.map(renderItem)}</div>
            <div className="space-y-3.5">{rightItems.map(renderItem)}</div>
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0B1120]">{faq.noResultsTitle}</p>
            <p className="text-sm text-slate-600 mt-1">{faq.noResultsSubtitle}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTopic('all');
              }}
              className="mt-4 inline-flex items-center rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 transition cursor-pointer"
            >
              {faq.resetBtn} ({faq.items.length})
            </button>
          </div>
        )}

        {/* Bottom CTA Card */}
        <div className="mt-14 rounded-3xl bg-[#0B1120] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FB923C]">
              {faq.ctaEyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
              {faq.ctaTitle}
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-2xl">{faq.ctaSubtitle}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href={localizePath('/contact', locale)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm px-5 py-3.5 transition"
            >
              <span>{faq.ctaContactBtn}</span>
            </Link>
            <Link
              href={localizePath('/demander-un-devis', locale)}
              className="inline-flex items-center justify-center gap-2 bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-orange-600/25 transition"
            >
              <span>{faq.ctaQuoteBtn}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
