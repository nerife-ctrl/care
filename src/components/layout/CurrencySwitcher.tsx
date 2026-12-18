'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CURRENCIES, SUPPORTED_CURRENCIES, type CurrencyCode } from '@/lib/currencies';
import { useCurrency } from '@/components/CurrencyProvider';

interface CurrencySwitcherProps {
  variant?: 'topbar' | 'mobilebar' | 'sidebar' | 'footer';
}

export default function CurrencySwitcher({ variant = 'topbar' }: CurrencySwitcherProps) {
  const { currency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const activeDef = CURRENCIES[currency] || CURRENCIES.EUR;

  const handleSelect = (code: CurrencyCode) => {
    setCurrency(code);
    setIsOpen(false);
  };

  if (variant === 'sidebar') {
    return (
      <div className="grid grid-cols-5 gap-1.5">
        {SUPPORTED_CURRENCIES.map((code) => {
          const def = CURRENCIES[code];
          const active = code === currency;
          return (
            <button
              key={code}
              type="button"
              onClick={() => handleSelect(code)}
              className={`flex items-center justify-center py-2 px-1 rounded-lg border text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-[#0B1120] text-white border-[#0B1120]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#EA580C] hover:text-[#EA580C]'
              }`}
            >
              {def.shortLabel}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {SUPPORTED_CURRENCIES.map((code) => {
          const def = CURRENCIES[code];
          const active = code === currency;
          return (
            <button
              key={code}
              type="button"
              onClick={() => handleSelect(code)}
              className={`inline-flex items-center px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                active
                  ? 'bg-[#EA580C] border-[#EA580C] text-white font-bold'
                  : 'bg-white/5 border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
              }`}
            >
              {def.shortLabel}
            </button>
          );
        })}
      </div>
    );
  }

  const isMobileBar = variant === 'mobilebar';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={activeDef.label}
        className={
          isMobileBar
            ? 'flex items-center gap-1 h-6 px-2 rounded-md border border-slate-700/80 bg-white/10 text-white text-[11px] font-bold transition cursor-pointer'
            : 'flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-700/80 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white text-xs font-semibold transition cursor-pointer'
        }
      >
        <span>{activeDef.shortLabel}</span>
        <svg
          className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-40 rounded-xl bg-white border border-slate-200 shadow-2xl py-1.5 z-[95]">
          {SUPPORTED_CURRENCIES.map((code) => {
            const def = CURRENCIES[code];
            const active = code === currency;
            return (
              <button
                key={code}
                type="button"
                onClick={() => handleSelect(code)}
                className={`w-full flex items-center justify-between px-3.5 py-2 text-xs transition cursor-pointer ${
                  active
                    ? 'bg-orange-50 text-[#EA580C] font-bold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B1120] font-semibold'
                }`}
              >
                <span>{def.label}</span>
                {active && (
                  <svg className="w-3.5 h-3.5 text-[#EA580C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
