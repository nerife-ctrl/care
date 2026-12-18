'use client';

import { useState, useEffect } from 'react';
import { useCareiDict } from '@/i18n/useCareiDict';

export default function BackToTop() {
  const dict = useCareiDict();
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-[196px] lg:bottom-24 right-4 sm:right-6 z-40 bg-[#0B1120] hover:bg-[#EA580C] text-white border border-slate-700/80 hover:border-[#EA580C] w-11 h-11 rounded-xl shadow-lg shadow-slate-950/25 transition-all hover:-translate-y-0.5 flex items-center justify-center cursor-pointer"
          aria-label={dict.backToTop.ariaLabel}
          title={dict.backToTop.ariaLabel}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M5 11l7-7 7 7M5 18l7-7 7 7" />
          </svg>
        </button>
      )}
    </>
  );
}
