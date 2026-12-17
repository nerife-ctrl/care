'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import NewsletterFooterForm from './NewsletterFooterForm';
import CareiLogo from '@/components/brand/CareiLogo';

type FooterProps = {
  supportPhone?: string;
  supportEmail?: string;
  footerBgColor?: string;
  footerTextColor?: string;
  footerHeadingColor?: string;
  footerAddress1?: string;
  footerAddress2?: string;
  footerLocationsTitle?: string;
  footerNewsletterTitle?: string;
  footerNewsletterText?: string;
  footerNewsletterPlaceholder?: string;
  footerCallUsText?: string;
  footerCopyright?: string;
  footerSocialFacebook?: string;
  footerSocialTwitter?: string;
  footerSocialInstagram?: string;
  footerSocialLinkedin?: string;
  footerColumns?: Array<{ title: string; links: Array<{ label: string; url: string }> }>;
  categories?: Array<{ id: string; name: string; slug: string | null }>;
  footerLogoImage?: string;
  footerDescription?: string;
  footerShowAddress?: boolean;
  footerShowEmail?: boolean;
  footerShowPhone?: boolean;
  footerPaymentAmex?: boolean;
  footerPaymentApplePay?: boolean;
  footerPaymentGooglePay?: boolean;
  footerPaymentMastercard?: boolean;
  footerPaymentVisa?: boolean;
  footerPaymentOpay?: boolean;
  contactSlug?: string;
};

export default function Footer({
  supportPhone = '+33 7 54 01 40 68',
  supportEmail = 'contact@careicontainers.com',
  footerBgColor = '#0B1120',
  footerTextColor = '#cbd5e1',
  footerHeadingColor = '#ffffff',
  footerAddress1 = '20 Rue Lamartine, 06000 Nice, France',
  footerNewsletterTitle = 'NEWSLETTER & ARRIVAGES',
  footerNewsletterText = 'Recevez nos arrivages de conteneurs, bungalows et remorques en stock.',
  footerNewsletterPlaceholder = 'Votre adresse e-mail',
  footerCopyright = '© 2026 CAREI CONTAINERS. Tous droits réservés.',
  footerLogoImage = '',
  footerDescription = 'Spécialiste français depuis 2021 de la vente de conteneurs maritimes, isolés, frigorifiques, offshores, bungalows modulaires et remorques Cheval Liberté, Debon & Böckmann.',
  footerShowAddress = true,
  footerShowEmail = true,
  footerShowPhone = true,
  contactSlug = 'contact',
}: FooterProps) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const phoneDisplay = supportPhone || '+33 7 54 01 40 68';
  const emailDisplay = supportEmail || 'contact@careicontainers.com';

  return (
    <footer
      className="font-sans pt-14 sm:pt-16 pb-28 lg:pb-10 relative border-t border-slate-800 bg-[#0B1120] text-slate-300"
      style={{ backgroundColor: footerBgColor, color: footerTextColor }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
          {/* Column 1: Brand & Nice Coordinates */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <CareiLogo variant="light" logoImage={footerLogoImage} />
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              {footerDescription}
            </p>
            <p className="text-[11px] font-bold tracking-wider uppercase text-slate-400 tabular-nums">
              SIRET : 850 696 691 00029
            </p>

            <div className="space-y-2 text-xs sm:text-sm pt-2">
              {footerShowAddress && footerAddress1 && (
                <div className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-slate-300">{footerAddress1}</span>
                </div>
              )}

              {footerShowPhone && (
                <div className="flex items-center gap-2.5">
                  <svg className="w-4 h-4 text-[#EA580C] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <a
                    href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                    className="text-white font-semibold hover:text-[#EA580C] transition"
                  >
                    {phoneDisplay}
                  </a>
                </div>
              )}

              {footerShowEmail && (
                <div className="flex items-center gap-2.5">
                  <svg className="w-4 h-4 text-[#EA580C] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <a href={`mailto:${emailDisplay}`} className="text-slate-300 hover:text-white transition break-all">
                    {emailDisplay}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Nos Gammes */}
          <div className="lg:col-span-2 border-t border-slate-800 pt-4 md:border-none md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection('gammes')}
              className="w-full flex md:hidden items-center justify-between font-bold text-xs tracking-wider uppercase mb-3 text-white"
            >
              <span>Nos Gammes</span>
              <svg
                className={`w-4 h-4 transition-transform ${openSection === 'gammes' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <h4
              className="hidden md:block font-bold text-xs tracking-wider uppercase mb-4 text-white"
              style={{ color: footerHeadingColor }}
            >
              Nos Gammes
            </h4>
            <ul className={`space-y-2.5 text-xs sm:text-sm text-slate-400 ${openSection === 'gammes' ? 'block pb-3' : 'hidden md:block'}`}>
              <li>
                <Link href="/shop?category=conteneur-maritime" className="hover:text-white transition">
                  Conteneurs Maritimes
                </Link>
              </li>
              <li>
                <Link href="/shop?category=conteneur-isole" className="hover:text-white transition">
                  Conteneurs Isolés
                </Link>
              </li>
              <li>
                <Link href="/shop?category=conteneur-refrigere" className="hover:text-white transition">
                  Conteneurs Frigorifiques
                </Link>
              </li>
              <li>
                <Link href="/shop?category=conteneur-offshore" className="hover:text-white transition">
                  Conteneurs Offshores
                </Link>
              </li>
              <li>
                <Link href="/shop?category=bungalow" className="hover:text-white transition">
                  Bungalows &amp; Modulaires
                </Link>
              </li>
              <li>
                <Link href="/shop?category=remorque-cheval" className="hover:text-white transition">
                  Remorques &amp; Vans
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Infos */}
          <div className="lg:col-span-2 border-t border-slate-800 pt-4 md:border-none md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection('services')}
              className="w-full flex md:hidden items-center justify-between font-bold text-xs tracking-wider uppercase mb-3 text-white"
            >
              <span>Services &amp; Infos</span>
              <svg
                className={`w-4 h-4 transition-transform ${openSection === 'services' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <h4
              className="hidden md:block font-bold text-xs tracking-wider uppercase mb-4 text-white"
              style={{ color: footerHeadingColor }}
            >
              Services &amp; Infos
            </h4>
            <ul className={`space-y-2.5 text-xs sm:text-sm text-slate-400 ${openSection === 'services' ? 'block pb-3' : 'hidden md:block'}`}>
              <li>
                <Link href="/demander-un-devis" className="hover:text-white transition">
                  Demander un devis
                </Link>
              </li>
              <li>
                <Link href="/#tailles" className="hover:text-white transition">
                  Guide des tailles
                </Link>
              </li>
              <li>
                <Link href="/#livraison" className="hover:text-white transition">
                  Livraison &amp; Grue
                </Link>
              </li>
              <li>
                <Link href="/order-tracking" className="hover:text-white transition">
                  Suivi de commande
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-white transition">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/financement" className="hover:text-white transition">
                  Financement
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition">
                  Questions fréquentes
                </Link>
              </li>
              <li>
                <Link href={`/${contactSlug}`} className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Légal & Newsletter */}
          <div className="lg:col-span-4 border-t border-slate-800 pt-6 md:border-none md:pt-0 space-y-5">
            <div>
              <h4
                className="font-bold text-xs tracking-wider uppercase mb-3 text-white"
                style={{ color: footerHeadingColor }}
              >
                {footerNewsletterTitle}
              </h4>
              <p className="text-xs sm:text-sm mb-3 leading-relaxed text-slate-400">
                {footerNewsletterText}
              </p>
              <NewsletterFooterForm placeholder={footerNewsletterPlaceholder} />
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
              <Link href="/conditions-generales-dachat" className="hover:text-white transition">
                CGV
              </Link>
              <Link href="/politique-dexpedition" className="hover:text-white transition">
                Politique d&apos;expédition
              </Link>
              <Link href="/politique-de-remboursement" className="hover:text-white transition">
                Remboursement
              </Link>
              <Link href="/garantie" className="hover:text-white transition">
                Garanties
              </Link>
              <Link href="/mentions-legales" className="hover:text-white transition">
                Mentions légales
              </Link>
              <Link href="/politique-de-cookies" className="hover:text-white transition">
                Cookies
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payment / Pro Badges */}
        <div className="border-t border-slate-800 pt-6 mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-400 text-center sm:text-left">
            {footerCopyright}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-bold text-slate-200 tracking-wide">
              VISA
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-bold text-slate-200 tracking-wide">
              MASTERCARD
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-200">
              Virement bancaire
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-200">
              PayPal
            </span>
            <span className="px-2.5 py-1 rounded-md bg-orange-950/60 border border-orange-800/60 text-[11px] font-semibold text-orange-300">
              Financement Pro
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
