'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useEffect, useState } from 'react';
import { localizePath, stripLocaleFromPath } from '@/i18n/config';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';

type MobileBottomNavProps = {
  onSearchClick: () => void;
  onLoginClick: () => void;
  userRole?: 'ADMIN' | 'CUSTOMER' | null;
  onCartClick?: () => void;
};

export default function MobileBottomNav({
  onSearchClick,
  onLoginClick,
  userRole = null,
  onCartClick,
}: MobileBottomNavProps) {
  const locale = useCareiLocale();
  const dict = useCareiDict();
  const [mounted, setMounted] = useState(false);
  const cartStore = useCartStore();
  const pathname = usePathname() || '/';
  const router = useRouter();

  const { pathWithoutLocale } = stripLocaleFromPath(pathname);
  const cartItems = cartStore.getTotalItems();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAccountClick = () => {
    if (userRole) {
      router.push(userRole === 'ADMIN' ? '/admin' : localizePath('/account', locale));
    } else {
      onLoginClick();
    }
  };

  const handleCartClick = () => {
    if (onCartClick) {
      onCartClick();
    } else {
      cartStore.setIsOpen(true);
    }
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#0B1120]/95 backdrop-blur-lg text-slate-400 border-t border-slate-800/90 z-[60] px-2 py-1.5 flex justify-around items-center pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.35)]"
    >
      {/* 1. Home */}
      <Link
        href={localizePath('/', locale)}
        aria-label={dict.mobileSidebar.home}
        className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] transition-colors ${
          pathWithoutLocale === '/' ? 'text-[#EA580C] font-bold' : 'hover:text-white'
        }`}
      >
        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={pathWithoutLocale === '/' ? 2.3 : 1.8}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
        <span className="text-[10px] tracking-tight">{dict.mobileSidebar.home}</span>
      </Link>

      {/* 2. Search */}
      <button
        type="button"
        onClick={onSearchClick}
        aria-label={dict.header.searchAria}
        className="flex flex-col items-center justify-center py-1 px-2 min-w-[56px] hover:text-white transition-colors cursor-pointer"
      >
        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="text-[10px] tracking-tight">{dict.hero.searchBtn}</span>
      </button>

      {/* 3. Shop / Catalog */}
      <Link
        href={localizePath('/shop', locale)}
        aria-label={dict.seo.shopTitle}
        className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] transition-colors ${
          pathWithoutLocale.startsWith('/shop') || pathWithoutLocale.startsWith('/produkt-kategorie')
            ? 'text-[#EA580C] font-bold'
            : 'hover:text-white'
        }`}
      >
        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={pathWithoutLocale.startsWith('/shop') ? 2.3 : 1.8}
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          />
        </svg>
        <span className="text-[10px] tracking-tight">{dict.seo.shopTitle}</span>
      </Link>

      {/* 4. Cart */}
      <button
        type="button"
        onClick={handleCartClick}
        aria-label={`${dict.mobileSidebar.cart} (${mounted ? cartItems : 0})`}
        className="flex flex-col items-center justify-center py-1 px-2 min-w-[56px] relative hover:text-white transition-colors cursor-pointer group"
      >
        <div className="relative">
          <svg className="w-5 h-5 mb-0.5 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          {mounted && cartItems > 0 && (
            <span className="absolute -top-1.5 -right-2.5 bg-[#EA580C] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-[#0B1120] shadow-sm">
              {cartItems > 99 ? '99+' : cartItems}
            </span>
          )}
        </div>
        <span className="text-[10px] tracking-tight text-white font-semibold">{dict.mobileSidebar.cart}</span>
      </button>

      {/* 5. Account / Login */}
      <button
        type="button"
        onClick={handleAccountClick}
        aria-label={dict.mobileSidebar.myAccount}
        className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] transition-colors cursor-pointer ${
          pathWithoutLocale.startsWith('/account') || pathWithoutLocale.startsWith('/admin')
            ? 'text-[#EA580C] font-bold'
            : 'hover:text-white'
        }`}
      >
        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={pathWithoutLocale.startsWith('/account') ? 2.3 : 1.8}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        <span className="text-[10px] tracking-tight truncate max-w-[60px]">
          {userRole ? (userRole === 'ADMIN' ? 'Admin' : dict.mobileSidebar.myAccount) : dict.mobileSidebar.myAccount}
        </span>
      </button>
    </nav>
  );
}
