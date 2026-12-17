'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
const LoginModal = dynamic(() => import('@/components/auth/LoginModal'), { ssr: false });
const CartDrawer = dynamic(() => import('@/components/cart/CartDrawer'), { ssr: false });
const WishlistDrawer = dynamic(() => import('@/components/wishlist/WishlistDrawer'), { ssr: false });
const SearchModal = dynamic(() => import('@/components/layout/SearchModal'), { ssr: false });
const MobileSidebar = dynamic(() => import('@/components/layout/MobileSidebar'), { ssr: false });
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import { getUserRole } from '@/actions/auth';
import type { ServiceAddonProduct } from '@/lib/services';
import CareiLogo from '@/components/brand/CareiLogo';

type HeaderProps = {
  announcement?: string;
  logoImage?: string;
  headerLogoHeight?: string;
  mobileLogoHeight?: string;
  menuLinks?: Array<{ label: string; url: string }>;
  topBarLinks?: Array<{ label: string; icon: string; url: string }>;
  loginText?: string;
  myAccountText?: string;
  adminDashboardText?: string;
  topBarBgColor?: string;
  topBarTextColor?: string;
  categories?: Array<{ id: string; name: string; slug: string | null; parentId?: string | null }>;
  searchBorderColor?: string;
  searchPlaceholder?: string;
  searchBtnText?: string;
  searchBtnBgColor?: string;
  searchBtnTextColor?: string;
  showNew?: boolean;
  showHot?: boolean;
  showSale?: boolean;
  mobileAboutTitle?: string;
  mobileAboutDesc?: string;
  mobileMenuLinks?: Array<{ label: string; url: string }>;
  mobileContactAddress?: string;
  mobileContactPhone?: string;
  mobileContactEmail?: string;
  mobileContactWebsite?: string;
  mobileHeaderBorderColor?: string;
  allCategoriesBgColor?: string;
  allCategoriesTextColor?: string;
  userRole?: 'ADMIN' | 'CUSTOMER' | null;
  serviceAddons?: ServiceAddonProduct[];
};

const DEFAULT_CAREI_MENU = [
  { label: 'Conteneurs', url: '/shop?category=conteneur-maritime' },
  { label: 'Bungalows', url: '/shop?category=bungalow' },
  { label: 'Remorques & Vans', url: '/shop?category=remorque-cheval' },
  { label: 'FAQ', url: '/faq' },
  { label: 'Contact', url: '/contact' },
];

const CONTENEUR_SUBMENU = [
  { label: 'Conteneurs Maritimes', url: '/shop?category=conteneur-maritime' },
  { label: 'Conteneurs Isolés', url: '/shop?category=conteneur-isole' },
  { label: 'Conteneurs Frigorifiques', url: '/shop?category=conteneur-refrigere' },
  { label: 'Conteneurs Offshores', url: '/shop?category=conteneur-offshore' },
];

export default function Header({
  announcement = 'Livraison & déchargement camion-grue partout en France • Devis sous 24h',
  logoImage = '',
  menuLinks = DEFAULT_CAREI_MENU,
  topBarLinks = [{ label: 'Suivi de commande', icon: 'truck', url: '/order-tracking' }],
  topBarBgColor = '#0B1120',
  topBarTextColor = '#cbd5e1',
  categories = [],
  searchPlaceholder = "Rechercher un conteneur 20', bungalow, remorque...",
  mobileAboutTitle = 'À propos de CAREI CONTAINERS',
  mobileAboutDesc = 'Vente de conteneurs maritimes, isolés, frigorifiques, bungalows modulaires et remorques partout en France depuis 2021.',
  mobileMenuLinks = DEFAULT_CAREI_MENU,
  mobileContactAddress = '20 Rue Lamartine, 06000 Nice, France',
  mobileContactPhone = '+33 7 54 01 40 68',
  mobileContactEmail = 'contact@careicontainers.com',
  mobileContactWebsite = 'https://careicontainers.com',
  mobileLogoHeight = '44',
  userRole = null,
  serviceAddons = [],
}: HeaderProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const cartStore = useCartStore();
  const wishlistStore = useWishlistStore();

  const cartItems = cartStore.getTotalItems();
  const wishlistItems = wishlistStore.items.length;
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  const [actualUserRole, setActualUserRole] = useState<'ADMIN' | 'CUSTOMER' | null>(userRole);

  useEffect(() => {
    getUserRole().then((role) => {
      setActualUserRole(role as 'ADMIN' | 'CUSTOMER' | null);
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const displayPhone = mobileContactPhone || '+33 7 54 01 40 68';
  const displayEmail = mobileContactEmail || 'contact@careicontainers.com';
  const navItems = menuLinks && menuLinks.length > 0 ? menuLinks : DEFAULT_CAREI_MENU;
  const cleanAnnouncement = (announcement || '').replace(
    /^Stock permanent en France depuis 2021\s*[•|-]?\s*/i,
    ''
  );

  return (
    <>
      <header className="w-full sticky top-0 z-50 font-sans">
        {/* Slim dark slate top info bar */}
        <div
          className="hidden md:block border-b border-slate-800/80 text-xs"
          style={{ backgroundColor: topBarBgColor, color: topBarTextColor }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 truncate">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="truncate font-medium tracking-wide">{cleanAnnouncement}</span>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <a
                href={`tel:${displayPhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 hover:text-white transition font-medium"
              >
                <svg className="w-3.5 h-3.5 text-[#EA580C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>{displayPhone}</span>
              </a>
              <a
                href={`mailto:${displayEmail}`}
                className="hidden lg:flex items-center gap-1.5 hover:text-white transition font-medium"
              >
                <svg className="w-3.5 h-3.5 text-[#EA580C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>{displayEmail}</span>
              </a>
              {topBarLinks &&
                topBarLinks.length > 0 &&
                topBarLinks
                  .filter((link) => link && link.label && !link.url?.includes('store-locator'))
                  .slice(0, 1)
                  .map((link, idx) => (
                    <Link
                      key={idx}
                      href={link.url}
                      className="hidden xl:flex items-center gap-1.5 hover:text-white transition font-medium border-l border-slate-700 pl-4"
                    >
                      <span>{link.label}</span>
                    </Link>
                  ))}
            </div>
          </div>
        </div>

        {/* Sticky architectural main navbar */}
        <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link href="/" className="shrink-0 flex items-center" aria-label="CAREI CONTAINERS Accueil">
              <CareiLogo variant="dark" logoImage={logoImage} />
            </Link>

            {/* Streamlined Desktop Navigation */}
            <nav
              aria-label="Navigation principale"
              className="hidden lg:flex items-center gap-1 xl:gap-2 min-w-0"
            >
              {navItems.map((link, idx) => {
                const isContainersLink = link.label.toLowerCase().includes('conteneur');
                if (isContainersLink) {
                  return (
                    <div key={idx} className="relative group">
                      <Link
                        href={link.url}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13.5px] font-semibold text-slate-700 hover:text-[#0B1120] hover:bg-slate-100/80 transition whitespace-nowrap"
                      >
                        <span>{link.label}</span>
                        <svg
                          className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#EA580C] transition-transform group-hover:rotate-180"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </Link>
                      <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-full pt-2 w-60 z-50">
                        <div className="bg-white border border-slate-200 rounded-xl shadow-xl py-1.5">
                          {CONTENEUR_SUBMENU.map((sub) => (
                            <Link
                              key={sub.url}
                              href={sub.url}
                              className="flex items-center justify-between px-4 py-2 text-[13px] font-semibold text-slate-700 hover:text-[#EA580C] hover:bg-orange-50/60 transition"
                            >
                              <span>{sub.label}</span>
                              <span className="text-slate-300 text-xs">&rarr;</span>
                            </Link>
                          ))}
                          <div className="border-t border-slate-100 my-1" />
                          <Link
                            href="/shop"
                            className="flex items-center justify-between px-4 py-2 text-[13px] font-bold text-[#0B1120] hover:text-[#EA580C] hover:bg-slate-50 transition"
                          >
                            <span>Explorer tout le catalogue</span>
                            <span className="text-[#EA580C] text-xs">&rarr;</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={idx}
                    href={link.url}
                    className="px-3 py-2 rounded-lg text-[13.5px] font-semibold text-slate-700 hover:text-[#0B1120] hover:bg-slate-100/80 transition whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions: Search Modal Trigger, Account, Wishlist, Cart, Quote CTA */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Search Modal Trigger (Desktop + Mobile) */}
              <button
                type="button"
                onClick={() => setIsSearchModalOpen(true)}
                aria-label="Rechercher dans le catalogue"
                title="Rechercher"
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-700 hover:text-[#EA580C] hover:border-[#EA580C]/40 hover:bg-orange-50/40 transition cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

              {/* Account / Admin Button */}
              <button
                type="button"
                onClick={() => {
                  if (actualUserRole) {
                    router.push(actualUserRole === 'ADMIN' ? '/admin' : '/account');
                  } else {
                    setIsLoginModalOpen(true);
                  }
                }}
                className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-700 hover:text-[#0B1120] hover:border-slate-300 hover:bg-slate-50 transition cursor-pointer"
                title={actualUserRole === 'ADMIN' ? 'Administration' : 'Mon compte'}
                aria-label="Mon compte"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </button>

              {/* Wishlist Button */}
              <button
                type="button"
                onClick={() => wishlistStore.setIsOpen(true)}
                className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-700 hover:text-[#0B1120] hover:border-slate-300 hover:bg-slate-50 transition relative cursor-pointer"
                title="Favoris"
                aria-label="Favoris"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {mounted && wishlistItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#EA580C] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistItems}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button
                type="button"
                onClick={() => cartStore.setIsOpen(true)}
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-700 hover:text-[#0B1120] hover:border-slate-300 hover:bg-slate-50 transition relative cursor-pointer"
                title="Panier"
                aria-label="Panier"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {mounted && cartItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#0B1120] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </button>

              {/* Primary CTA: Demander un devis */}
              <Link
                href="/demander-un-devis"
                className="hidden sm:inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs sm:text-[13px] font-bold px-4 py-2.5 rounded-xl shadow-sm shadow-orange-600/20 transition whitespace-nowrap"
              >
                <span>Demander un devis</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              {/* Mobile menu toggle */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Menu"
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-800 hover:bg-slate-50 transition cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />

        <CartDrawer
          isOpen={cartStore.isOpen}
          onClose={() => cartStore.setIsOpen(false)}
          serviceAddons={serviceAddons}
        />

        <WishlistDrawer isOpen={wishlistStore.isOpen} onClose={() => wishlistStore.setIsOpen(false)} />

        <SearchModal
          isOpen={isSearchModalOpen}
          onClose={() => setIsSearchModalOpen(false)}
          placeholder={searchPlaceholder}
        />

        <MobileBottomNav
          onSearchClick={() => setIsSearchModalOpen(true)}
          onLoginClick={() => setIsLoginModalOpen(true)}
          userRole={actualUserRole}
          onCartClick={() => cartStore.setIsOpen(true)}
        />

        <MobileSidebar
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          logoImage={logoImage}
          logoHeight={mobileLogoHeight}
          aboutTitle={mobileAboutTitle}
          aboutDesc={mobileAboutDesc}
          menuLinks={navItems.length > 0 ? navItems : mobileMenuLinks}
          contactAddress={mobileContactAddress}
          contactPhone={displayPhone}
          contactEmail={displayEmail}
          contactWebsite={mobileContactWebsite}
          categories={categories}
        />
      </header>
    </>
  );
}
