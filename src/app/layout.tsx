import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CurrencyProvider from "@/components/CurrencyProvider";
import { defaultCurrencyOptions } from "@/lib/formatPrice";
import DeferredWidgets from "@/components/layout/DeferredWidgets";
import StoreLayout from "@/components/layout/StoreLayout";
import ThemeProvider from "@/components/layout/ThemeProvider";
import ZoomController from "@/components/layout/ZoomController";
import GoogleAnalytics from "@/components/layout/GoogleAnalytics";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getLocale } from "next-intl/server";
import { PostHogProvider } from "@/components/providers/PostHogProvider";
import { Toaster } from "react-hot-toast";
import {
  getCachedSettings,
  getCachedCategoriesTree,
  getCachedProductCounts,
  getCachedServiceProducts,
} from "@/lib/cache";
import { safeJsonLd } from "@/lib/security";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "CAREI CONTAINERS";

export async function generateMetadata(): Promise<Metadata> {
  const settingsMap = await getCachedSettings();
  const faviconUrl = settingsMap["FAVICON_IMAGE"];
  const title =
    settingsMap["HOME_META_TITLE"] ||
    "CAREI CONTAINERS | Conteneurs Maritimes, Bungalows & Remorques en France";
  const description =
    settingsMap["HOME_META_DESCRIPTION"] ||
    "Vente de conteneurs maritimes, isolés, frigorifiques, offshores, bungalows modulaires et remorques Cheval Liberté, Debon & Böckmann. Stock permanent depuis 2021, livraison avec camion-grue partout en France.";
  const ogImage = settingsMap["HEADER_LOGO_IMAGE"] || "/images/carei/carei-containers-logo-dark.png";

  const baseUrl = SITE_URL;

  const googleRaw = settingsMap["GOOGLE_SITE_VERIFICATION"]?.trim();
  const bingRaw = (settingsMap["BING_SITE_VERIFICATION"] || settingsMap["MSVALIDATE_01"])?.trim();

  const verification: NonNullable<Metadata["verification"]> = {};
  if (googleRaw) {
    const gscMatch = googleRaw.match(/content=["']([^"']+)["']/i);
    verification.google = gscMatch ? gscMatch[1].trim() : googleRaw;
  }
  if (bingRaw) {
    const bingMatch = bingRaw.match(/content=["']([^"']+)["']/i);
    const bingCode = bingMatch ? bingMatch[1].trim() : bingRaw;
    verification.other = {
      "msvalidate.01": [bingCode],
    };
  }

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    openGraph: {
      title,
      description,
      url: baseUrl,
      siteName: storeName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${storeName} — Conteneurs, Bungalows & Remorques`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    icons: faviconUrl
      ? {
          icon: [
            { url: faviconUrl },
            { url: faviconUrl, type: "image/png" },
            { url: faviconUrl, type: "image/x-icon" },
          ],
          shortcut: [faviconUrl],
          apple: [{ url: faviconUrl }],
        }
      : undefined,
    verification: Object.keys(verification).length > 0 ? verification : undefined,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const messages = await getMessages();
  const locale = await getLocale();

  const userRole: "ADMIN" | "CUSTOMER" | null = null;

  const settingsMap = await getCachedSettings();

  const currencyOptions = {
    currencySymbol: settingsMap.currencySymbol || defaultCurrencyOptions.currencySymbol,
    currencyPosition: (settingsMap.currencyPosition as any) || defaultCurrencyOptions.currencyPosition,
    thousandSeparator:
      settingsMap.thousandSeparator !== undefined
        ? settingsMap.thousandSeparator
        : defaultCurrencyOptions.thousandSeparator,
    decimalSeparator: settingsMap.decimalSeparator || defaultCurrencyOptions.decimalSeparator,
    taxIncludedInPrice: settingsMap.TAX_INCLUDED_IN_PRICE === "true",
    defaultVatRate: Number(settingsMap.DEFAULT_VAT_RATE) || 20,
  };
  const contactSlug = settingsMap.CONTACT_SLUG || "contact";
  const defaultMenuLinks = [
    { label: "Conteneurs", url: "/shop?category=conteneur-maritime" },
    { label: "Bungalows", url: "/shop?category=bungalow" },
    { label: "Remorques & Vans", url: "/shop?category=remorque-cheval" },
    { label: "FAQ", url: "/faq" },
    { label: "Contact", url: `/${contactSlug}` },
  ];

  let menuLinks = defaultMenuLinks;
  try {
    if (settingsMap.HEADER_MENU_LINKS) {
      menuLinks = JSON.parse(settingsMap.HEADER_MENU_LINKS);
    }
  } catch (e) {
    console.error("Erreur parsing HEADER_MENU_LINKS", e);
  }

  const defaultFooterColumns = [
    {
      title: "Nos Gammes",
      links: [
        { label: "Conteneurs Maritimes", url: "/shop?category=conteneur-maritime" },
        { label: "Conteneurs Isolés", url: "/shop?category=conteneur-isole" },
        { label: "Conteneurs Frigorifiques", url: "/shop?category=conteneur-refrigere" },
        { label: "Conteneurs Offshores", url: "/shop?category=conteneur-offshore" },
        { label: "Bungalows & Modulaires", url: "/shop?category=bungalow" },
        { label: "Remorques & Vans", url: "/shop?category=remorque-cheval" },
      ],
    },
    {
      title: "Services & Infos",
      links: [
        { label: "Demander un devis", url: "/demander-un-devis" },
        { label: "Guide des tailles", url: "/#tailles" },
        { label: "Livraison & Grue", url: "/#livraison" },
        { label: "Suivi de commande", url: "/order-tracking" },
        { label: "Contact", url: `/${contactSlug}` },
      ],
    },
  ];
  let footerColumns = defaultFooterColumns;
  try {
    if (settingsMap.FOOTER_COLUMNS) {
      footerColumns = JSON.parse(settingsMap.FOOTER_COLUMNS);
    }
  } catch (e) {}

  const defaultTopBarLinks = [
    { label: "Suivi de commande", icon: "truck", url: "/order-tracking" },
  ];
  let topBarLinks = defaultTopBarLinks;
  try {
    if (settingsMap.TOP_BAR_LINKS) {
      topBarLinks = JSON.parse(settingsMap.TOP_BAR_LINKS);
    }
  } catch (e) {}

  topBarLinks = (topBarLinks || []).filter(
    (link: any) => link && link.label && !link.url?.includes("store-locator")
  );

  const { newCount: newProductsCount, hotCount: hotProductsCount, saleCount: saleProductsCount } =
    await getCachedProductCounts();

  const storeSettings = {
    announcement: (
      settingsMap.HEADER_ANNOUNCEMENT_TEXT ||
      settingsMap.HEADER_ANNOUNCEMENT ||
      "Livraison & déchargement camion-grue partout en France • Devis sous 24h"
    ).replace(/^Stock permanent en France depuis 2021\s*[•|-]?\s*/i, ""),
    logoImage:
      settingsMap.HEADER_LOGO_IMAGE && settingsMap.HEADER_LOGO_IMAGE !== "/logo.png"
        ? settingsMap.HEADER_LOGO_IMAGE
        : "",
    supportPhone: settingsMap.FOOTER_SUPPORT_PHONE ?? settingsMap.HEADER_SUPPORT_PHONE ?? "+33 7 54 01 40 68",
    supportEmail:
      settingsMap.FOOTER_SUPPORT_EMAIL ?? settingsMap.HEADER_SUPPORT_EMAIL ?? "contact@careicontainers.com",
    menuLinks,
    topBarLinks,
    loginText: settingsMap.LOGIN_TEXT,
    myAccountText: settingsMap.MY_ACCOUNT_TEXT,
    adminDashboardText: settingsMap.ADMIN_DASHBOARD_TEXT,
    topBarBgColor: settingsMap.TOP_BAR_BG_COLOR || "#0B1120",
    topBarTextColor: settingsMap.TOP_BAR_TEXT_COLOR || "#cbd5e1",
    footerBgColor: settingsMap.FOOTER_BG_COLOR || "#0B1120",
    footerTextColor: settingsMap.FOOTER_TEXT_COLOR || "#cbd5e1",
    footerHeadingColor: settingsMap.FOOTER_HEADING_COLOR || "#ffffff",
    footerAddress1: settingsMap.FOOTER_ADDRESS_1 ?? "20 Rue Lamartine, 06000 Nice, France",
    footerAddress2: settingsMap.FOOTER_ADDRESS_2 ?? "",
    footerLocationsTitle: settingsMap.FOOTER_LOCATIONS_TITLE || "Siège & Dépôt",
    footerNewsletterTitle: settingsMap.FOOTER_NEWSLETTER_TITLE || "NEWSLETTER & ARRIVAGES",
    footerNewsletterText:
      settingsMap.FOOTER_NEWSLETTER_TEXT ||
      "Recevez nos arrivages hebdomadaires de conteneurs, bungalows et remorques en stock.",
    footerNewsletterPlaceholder: settingsMap.FOOTER_NEWSLETTER_PLACEHOLDER || "Votre adresse e-mail",
    footerCallUsText: settingsMap.FOOTER_CALL_US_TEXT || "Conseiller dédié",
    footerCopyright: settingsMap.FOOTER_COPYRIGHT || "© 2026 CAREI CONTAINERS. Tous droits réservés.",
    footerSocialFacebook: settingsMap.FOOTER_SOCIAL_FACEBOOK || "#",
    footerSocialTwitter: settingsMap.FOOTER_SOCIAL_TWITTER || "#",
    footerSocialInstagram: settingsMap.FOOTER_SOCIAL_INSTAGRAM || "#",
    footerSocialLinkedin: settingsMap.FOOTER_SOCIAL_LINKEDIN || "#",
    footerColumns,
    footerLogoImage: settingsMap.FOOTER_LOGO_IMAGE || settingsMap.HEADER_LOGO_IMAGE || "",
    footerDescription:
      settingsMap.FOOTER_DESCRIPTION ||
      "Spécialiste français depuis 2021 de la vente de conteneurs maritimes, isolés, frigorifiques, offshores, bungalows modulaires et remorques Cheval Liberté, Debon & Böckmann.",
    footerShowAddress: settingsMap.FOOTER_SHOW_ADDRESS !== "false",
    footerShowEmail: settingsMap.FOOTER_SHOW_EMAIL !== "false",
    footerShowPhone: settingsMap.FOOTER_SHOW_PHONE !== "false",
    footerPaymentAmex: settingsMap.FOOTER_PAYMENT_AMEX !== "false",
    footerPaymentApplePay: settingsMap.FOOTER_PAYMENT_APPLE_PAY !== "false",
    footerPaymentGooglePay: settingsMap.FOOTER_PAYMENT_GOOGLE_PAY !== "false",
    footerPaymentMastercard: settingsMap.FOOTER_PAYMENT_MASTERCARD !== "false",
    footerPaymentVisa: settingsMap.FOOTER_PAYMENT_VISA !== "false",
    footerPaymentOpay: settingsMap.FOOTER_PAYMENT_OPAY !== "false",
    categories: await getCachedCategoriesTree(),
    serviceAddons: await getCachedServiceProducts(),
    maintenanceMode: settingsMap.MAINTENANCE_MODE === "true",
    maintenanceTitle: settingsMap.MAINTENANCE_TITLE || "Site en maintenance",
    maintenanceMessage:
      settingsMap.MAINTENANCE_MESSAGE ||
      "Nous mettons à jour notre parc de conteneurs et remorques. Nous revenons très vite !",
    maintenanceImage: settingsMap.MAINTENANCE_IMAGE || "",
    searchBorderColor: settingsMap.SEARCH_BORDER_COLOR || "#e2e8f0",
    searchPlaceholder:
      settingsMap.SEARCH_PLACEHOLDER || "Rechercher un conteneur 20', bungalow, remorque...",
    searchBtnText: settingsMap.SEARCH_BTN_TEXT || "Rechercher",
    searchBtnBgColor: settingsMap.SEARCH_BTN_BG_COLOR || "#ea580c",
    searchBtnTextColor: settingsMap.SEARCH_BTN_TEXT_COLOR || "#ffffff",
    showNew: newProductsCount > 0,
    showHot: hotProductsCount >= 3,
    showSale: saleProductsCount > 0,
    mobileAboutTitle: settingsMap.MOBILE_ABOUT_TITLE || "À propos de CAREI CONTAINERS",
    mobileAboutDesc:
      settingsMap.MOBILE_ABOUT_DESC ||
      "Vente et livraison de conteneurs maritimes, frigorifiques, bungalows modulaires et remorques partout en France depuis 2021.",
    mobileMenuLinks: (() => {
      try {
        return settingsMap.MOBILE_MENU_LINKS ? JSON.parse(settingsMap.MOBILE_MENU_LINKS) : menuLinks;
      } catch {
        return menuLinks;
      }
    })(),
    mobileContactAddress:
      settingsMap.MOBILE_CONTACT_ADDRESS && !settingsMap.MOBILE_CONTACT_ADDRESS.includes("123 Main")
        ? settingsMap.MOBILE_CONTACT_ADDRESS.trim()
        : settingsMap.FOOTER_ADDRESS_1?.trim() ||
          settingsMap.CONTACT_ADDRESS?.trim() ||
          "20 Rue Lamartine, 06000 Nice, France",
    mobileContactPhone:
      settingsMap.MOBILE_CONTACT_PHONE &&
      !settingsMap.MOBILE_CONTACT_PHONE.includes("123 456") &&
      !settingsMap.MOBILE_CONTACT_PHONE.includes("253 000")
        ? settingsMap.MOBILE_CONTACT_PHONE.trim()
        : settingsMap.FOOTER_SUPPORT_PHONE?.trim() ||
          settingsMap.HEADER_SUPPORT_PHONE?.trim() ||
          settingsMap.CONTACT_PHONE?.trim() ||
          "+33 7 54 01 40 68",
    mobileContactEmail:
      settingsMap.MOBILE_CONTACT_EMAIL && !settingsMap.MOBILE_CONTACT_EMAIL.includes("example.com")
        ? settingsMap.MOBILE_CONTACT_EMAIL.trim()
        : settingsMap.FOOTER_SUPPORT_EMAIL?.trim() ||
          settingsMap.HEADER_SUPPORT_EMAIL?.trim() ||
          settingsMap.CONTACT_EMAIL_DISPLAY?.trim() ||
          "contact@careicontainers.com",
    mobileContactWebsite:
      settingsMap.MOBILE_CONTACT_WEBSITE && !settingsMap.MOBILE_CONTACT_WEBSITE.includes("example.com")
        ? settingsMap.MOBILE_CONTACT_WEBSITE
        : "https://careicontainers.com",
    mobileHeaderBorderColor: settingsMap.MOBILE_HEADER_BORDER_COLOR || "#e2e8f0",
    allCategoriesBgColor: settingsMap.ALL_CATEGORIES_BG_COLOR || "#0b1120",
    allCategoriesTextColor: settingsMap.ALL_CATEGORIES_TEXT_COLOR || "#ffffff",
    contactSlug,
  };

  const rawFont = settingsMap.GLOBAL_FONT_FAMILY || "Inter";
  const globalFont = /^[A-Za-z0-9 \-]{1,50}$/.test(rawFont) ? rawFont : "Inter";
  const fontUrl = `https://fonts.googleapis.com/css2?family=${globalFont.replace(
    / /g,
    "+"
  )}:wght@300;400;500;600;700;800&display=swap`;

  return (
    <html lang={locale} className={`${inter.variable} ${jakarta.variable} h-full antialiased`}>
      <head>
        <link rel="alternate" type="application/rss+xml" title={`${storeName} - Blog RSS`} href="/rss.xml" />
        {settingsMap.FAVICON_IMAGE && (
          <>
            <link rel="icon" href={settingsMap.FAVICON_IMAGE} />
            <link rel="shortcut icon" href={settingsMap.FAVICON_IMAGE} />
            <link rel="apple-touch-icon" href={settingsMap.FAVICON_IMAGE} />
          </>
        )}
        {globalFont !== "Inter" && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link href={fontUrl} rel="stylesheet" />
            <style>{`
              :root {
                --font-inter: '${globalFont}', sans-serif;
              }
              body, .font-sans {
                font-family: '${globalFont}', sans-serif !important;
              }
            `}</style>
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: storeName,
              image: settingsMap.HEADER_LOGO_IMAGE || "/images/carei/hero-depot.png",
              url: SITE_URL,
              telephone:
                settingsMap.FOOTER_SUPPORT_PHONE ?? settingsMap.HEADER_SUPPORT_PHONE ?? "+33 7 54 01 40 68",
              email:
                settingsMap.FOOTER_SUPPORT_EMAIL ??
                settingsMap.HEADER_SUPPORT_EMAIL ??
                "contact@careicontainers.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: settingsMap.FOOTER_ADDRESS_1 || "20 Rue Lamartine",
                postalCode: "06000",
                addressLocality: "Nice",
                addressCountry: settingsMap.STORE_COUNTRY || "FR",
              },
              description:
                "Vente et livraison de conteneurs maritimes, isolés, frigorifiques, offshores, bungalows modulaires et remorques en France depuis 2021. SIRET 85069669100029.",
            }),
          }}
        />
        <ThemeProvider themeColor={settingsMap.THEME_COLOR || "#EA580C"} />
        <ZoomController />
        <NextIntlClientProvider messages={messages} locale={locale}>
          <PostHogProvider>
            <CurrencyProvider options={currencyOptions}>
              <StoreLayout settings={storeSettings} userRole={userRole}>
                <Toaster position="bottom-right" />
                {children}
                <DeferredWidgets
                  chatEnabled={settingsMap.CHAT_ENABLED !== "false"}
                  chatStoreName={settingsMap.CHAT_STORE_NAME || settingsMap.STORE_NAME || "CAREI CONTAINERS"}
                  chatStoreIcon={
                    settingsMap.CHAT_STORE_ICON ||
                    settingsMap.HEADER_LOGO_IMAGE ||
                    settingsMap.FAVICON_IMAGE ||
                    "/images/carei/carei-containers-logo-dark.png"
                  }
                />
              </StoreLayout>
            </CurrencyProvider>
          </PostHogProvider>
        </NextIntlClientProvider>
        <GoogleAnalytics gaId={settingsMap.GOOGLE_ANALYTICS_ID} />
      </body>
    </html>
  );
}
