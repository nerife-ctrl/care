'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  LOCALE_COOKIE_NAME,
  LOCALE_META,
  SUPPORTED_LOCALES,
  localizePath,
  stripLocaleFromPath,
  type Locale,
} from '@/i18n/config';
import { useCareiLocale } from '@/i18n/useCareiDict';
import FlagIcon from './FlagIcon';

interface LanguageSwitcherProps {
  variant?: 'topbar' | 'navbar' | 'sidebar' | 'footer';
}

export default function LanguageSwitcher({ variant = 'topbar' }: LanguageSwitcherProps) {
  const activeLocale = useCareiLocale();
  const pathname = usePathname() || '/';
  const [isOpen, setIsOpen] = useState(false);
  const [querySuffix, setQuerySuffix] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setQuerySuffix(window.location.search || '');
    }
  }, [pathname]);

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

  const { pathWithoutLocale } = stripLocaleFromPath(pathname);

  const buildTargetHref = (loc: Locale) => {
    const localized = localizePath(pathWithoutLocale, loc);
    return `${localized}${querySuffix}`;
  };

  const handleSelectLocale = (loc: Locale) => {
    if (typeof document !== 'undefined') {
      document.cookie = `${LOCALE_COOKIE_NAME}=${loc}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    }
    setIsOpen(false);
  };

  const activeMeta = LOCALE_META[activeLocale];

  if (variant === 'sidebar') {
    return (
      <div className="grid grid-cols-3 gap-1.5">
        {SUPPORTED_LOCALES.map((loc) => {
          const meta = LOCALE_META[loc];
          const active = loc === activeLocale;
          return (
            <a
              key={loc}
              href={buildTargetHref(loc)}
              onClick={() => handleSelectLocale(loc)}
              className={`flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg border text-xs font-bold transition ${
                active
                  ? 'bg-[#0B1120] text-white border-[#0B1120]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#EA580C] hover:text-[#EA580C]'
              }`}
            >
              <span>
                <FlagIcon locale={loc} />
              </span>
              <span>{meta.short}</span>
            </a>
          );
        })}
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {SUPPORTED_LOCALES.map((loc) => {
          const meta = LOCALE_META[loc];
          const active = loc === activeLocale;
          return (
            <a
              key={loc}
              href={buildTargetHref(loc)}
              hrefLang={meta.htmlLang}
              onClick={() => handleSelectLocale(loc)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition ${
                active
                  ? 'bg-[#EA580C] border-[#EA580C] text-white font-bold'
                  : 'bg-white/5 border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
              }`}
            >
              <span>
                <FlagIcon locale={loc} />
              </span>
              <span>{meta.label}</span>
            </a>
          );
        })}
      </div>
    );
  }

  const isNavbar = variant === 'navbar';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={activeMeta.label}
        className={
          isNavbar
            ? 'flex items-center gap-1.5 h-9 sm:h-10 px-2.5 rounded-xl border border-slate-200 text-slate-700 hover:text-[#0B1120] hover:border-slate-300 hover:bg-slate-50 text-xs font-bold transition cursor-pointer'
            : 'flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-700/80 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white text-xs font-semibold transition cursor-pointer'
        }
      >
        <FlagIcon locale={activeLocale} />
        <span>{activeMeta.short}</span>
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
        <div className="absolute right-0 top-full mt-2 w-44 rounded-xl bg-white border border-slate-200 shadow-2xl py-1.5 z-[90]">
          {SUPPORTED_LOCALES.map((loc) => {
            const meta = LOCALE_META[loc];
            const active = loc === activeLocale;
            return (
              <a
                key={loc}
                href={buildTargetHref(loc)}
                hrefLang={meta.htmlLang}
                onClick={() => handleSelectLocale(loc)}
                className={`flex items-center justify-between px-3.5 py-2 text-xs transition ${
                  active
                    ? 'bg-orange-50 text-[#EA580C] font-bold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B1120] font-semibold'
                }`}
              >
                <span className="flex items-center gap-2">
                  <FlagIcon locale={loc} />
                  <span>{meta.label}</span>
                </span>
                {active && (
                  <svg className="w-3.5 h-3.5 text-[#EA580C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
