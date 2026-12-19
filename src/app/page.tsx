import ThermalHero from '@/components/home/ThermalHero';
import Newsletter from '@/components/home/Newsletter';
import PromoBanners from '@/components/home/PromoBanners';
import FullWidthBanner from '@/components/home/FullWidthBanner';
import TrustBar from '@/components/home/TrustBar';
import BrandCarousel from '@/components/home/BrandCarousel';
import CategoryExplorer from '@/components/home/CategoryExplorer';
import GrossgeraeteSection from '@/components/home/GrossgeraeteSection';
import KleingeraeteSection from '@/components/home/KleingeraeteSection';
import GamingSection from '@/components/home/GamingSection';
import ProductGrid from '@/components/home/ProductGrid';
import BestDeals from '@/components/home/BestDeals';
import BestSeller from '@/components/home/BestSeller';
import FeaturedProductTabs from '@/components/home/FeaturedProductTabs';
import HeatingGuideBlogs from '@/components/home/HeatingGuideBlogs';
import CareiLandingClient from '@/components/home/carei/CareiLandingClient';
import { SectionConfig } from '@/app/admin/(dashboard)/landing/LandingForm';
import {
  getCachedSettings,
  getCachedHomepageProducts,
  getCachedCareiHomepageData,
} from '@/lib/cache';
import {
  CAREI_CATEGORIES,
  CAREI_FALLBACK_REVIEWS,
  classifyProductUniverse,
  extractProductMetadata,
  getCategoryFallbackImage,
  type CareiCatalogItem,
  type CareiCategorySlug,
  type CareiReviewItem,
  type CareiSizeSpec,
} from '@/lib/careiCatalog';

export const revalidate = 86400;

const BALANCED_UNIVERSE_ORDER: CareiCategorySlug[] = [
  'conteneurs-maritimes',
  'remorques',
  'bungalows',
  'conteneurs-frigorifiques',
  'conteneurs-isoles',
  'conteneurs-offshores',
];

export default async function Home() {
  const [settings, careiData] = await Promise.all([
    getCachedSettings(),
    getCachedCareiHomepageData(),
  ]);

  // Preserve custom Landing Page Builder rendering only if an admin explicitly saved HOMEPAGE_LAYOUT
  let customLayout: SectionConfig[] = [];
  if (settings.HOMEPAGE_LAYOUT) {
    try {
      const parsed = JSON.parse(settings.HOMEPAGE_LAYOUT);
      if (Array.isArray(parsed) && parsed.length > 0) {
        customLayout = parsed;
      }
    } catch (e) {
      console.error('Failed to parse HOMEPAGE_LAYOUT', e);
    }
  }

  if (customLayout.length > 0) {
    const { formattedProducts, grossProducts, kleinProducts, gamingProducts } =
      await getCachedHomepageProducts();

    const heroShowcaseProducts = formattedProducts
      .filter((p) => p.images && p.images.length > 0)
      .slice(0, 8)
      .map((p) => {
        const savings = p.compareAtPrice && p.compareAtPrice > p.price ? p.compareAtPrice - p.price : 0;
        const discountPct =
          p.compareAtPrice && p.compareAtPrice > p.price
            ? Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100)
            : null;
        return {
          id: p.id,
          title: p.title,
          subtitle: p.categoryName
            ? `${p.categoryName} • CAREI CONTAINERS`
            : 'Stock permanent CAREI CONTAINERS',
          price: p.price,
          compareAtPrice: p.compareAtPrice,
          image: p.images[0],
          badge: discountPct ? `PROMO -${discountPct}%` : 'EN STOCK',
          badgeTech: p.categoryName ? `⭐ ${p.categoryName}` : '⭐ Qualité ISO',
          badgeTech2: savings > 0 ? `Économie ${savings.toFixed(0)} €` : 'Livraison rapide',
          categoryName: p.categoryName || '',
        };
      });

    const activeSections = customLayout.filter((s) => s.enabled);

    const renderSection = (section: SectionConfig) => {
      switch (section.type) {
        case 'Hero':
          return (
            <ThermalHero
              key={section.id}
              config={section.settings}
              showcaseProducts={heroShowcaseProducts}
            />
          );
        case 'TrustBar':
          return <TrustBar key={section.id} />;
        case 'CategoryExplorer':
          return <CategoryExplorer key={section.id} />;
        case 'Grossgeraete':
          return (
            <GrossgeraeteSection
              key={section.id}
              initialProducts={grossProducts}
              config={section.settings}
            />
          );
        case 'BrandCarousel':
          return <BrandCarousel key={section.id} />;
        case 'Kleingeraete':
          return (
            <KleingeraeteSection
              key={section.id}
              initialProducts={kleinProducts}
              config={section.settings}
            />
          );
        case 'Gaming':
          return (
            <GamingSection
              key={section.id}
              initialProducts={gamingProducts}
              config={section.settings}
            />
          );
        case 'ProductGrid':
          return <ProductGrid key={section.id} config={section.settings} />;
        case 'BestDeals':
          return <BestDeals key={section.id} config={section.settings} />;
        case 'BestSeller':
          return <BestSeller key={section.id} config={section.settings} />;
        case 'FeaturedProductTabs':
          return <FeaturedProductTabs key={section.id} initialProducts={formattedProducts} />;
        case 'ShippingSimulator':
          return <BrandCarousel key={section.id} />;
        case 'HeatingGuideBlogs':
        case 'LatestBlogs':
          return <HeatingGuideBlogs key={section.id} />;
        case 'Newsletter':
          return <Newsletter key={section.id} config={section.settings} />;
        case 'PromoBanners':
          return <PromoBanners key={section.id} config={section.settings} />;
        case 'FullWidthBanner':
          return <FullWidthBanner key={section.id} config={section.settings} />;
        default:
          return null;
      }
    };

    return (
      <div className="min-h-screen bg-white">
        <main>{activeSections.map(renderSection)}</main>
      </div>
    );
  }

  // Transform 100% of real imported DB products for CAREI CONTAINERS landing page
  const liveProducts = careiData.products || [];
  const rawItems: CareiCatalogItem[] = liveProducts.map((p) => {
    const catSlugs = p.categories.map((c) => c.slug || '').filter(Boolean);
    const catNames = p.categories.map((c) => c.name).filter(Boolean);
    const categorySlug = classifyProductUniverse(catSlugs, catNames, p.title);
    const categoryMeta = CAREI_CATEGORIES.find((c) => c.slug === categorySlug);
    const meta = extractProductMetadata(p.title, catNames, p.attributes, p.brand?.name);

    return {
      id: p.id,
      slug: p.slug,
      title: p.title,
      categorySlug,
      categoryName: categoryMeta?.name || (categorySlug === 'accessoires' ? 'Accessoires & Sécurité' : 'Conteneurs'),
      price: p.price,
      compareAtPrice: p.compareAtPrice,
      condition: meta.condition,
      year: meta.year,
      sizeLabel: meta.sizeLabel,
      dimensions: meta.dimensions,
      specs: meta.specs,
      image: p.images?.[0] || getCategoryFallbackImage(categorySlug),
      description: `${p.title} disponible dans notre parc CAREI CONTAINERS.`,
      inStock: true,
      isLiveProduct: true,
      brand: meta.brand,
    };
  });

  // Sort within each universe: priced items first, then "Sur devis" (0 €)
  const buckets = new Map<CareiCategorySlug, CareiCatalogItem[]>();
  for (const item of rawItems) {
    if (!buckets.has(item.categorySlug)) buckets.set(item.categorySlug, []);
    buckets.get(item.categorySlug)!.push(item);
  }
  for (const list of buckets.values()) {
    list.sort((a, b) => {
      const aPriced = a.price > 0 ? 0 : 1;
      const bPriced = b.price > 0 ? 0 : 1;
      if (aPriced !== bPriced) return aPriced - bPriced;
      return 0;
    });
  }

  // Interleave items across the 6 flagship universes so the default view showcases every category
  const catalogItems: CareiCatalogItem[] = [];
  const cursors = new Map<CareiCategorySlug, number>();
  let added = true;
  while (added) {
    added = false;
    for (const slug of BALANCED_UNIVERSE_ORDER) {
      const list = buckets.get(slug) || [];
      const idx = cursors.get(slug) || 0;
      if (idx < list.length) {
        catalogItems.push(list[idx]);
        cursors.set(slug, idx + 1);
        added = true;
      }
    }
  }
  for (const item of buckets.get('accessoires') || []) {
    catalogItems.push(item);
  }

  // Compute exact live counts & starting prices per universe + per size
  const categoryCounts: Partial<Record<CareiCategorySlug, number>> = {};
  const categoryMinPrices: Partial<Record<CareiCategorySlug, number>> = {};
  const sizeMinPrices: Partial<Record<CareiSizeSpec['id'], number>> = {};

  for (const item of catalogItems) {
    categoryCounts[item.categorySlug] = (categoryCounts[item.categorySlug] || 0) + 1;
    if (item.price > 0) {
      const prevMin = categoryMinPrices[item.categorySlug];
      if (prevMin === undefined || item.price < prevMin) {
        categoryMinPrices[item.categorySlug] = item.price;
      }

      if (item.categorySlug !== 'remorques' && item.categorySlug !== 'accessoires') {
        const sizeText = `${item.sizeLabel} ${item.title}`.toLowerCase();
        const updateSizeMin = (key: CareiSizeSpec['id']) => {
          const cur = sizeMinPrices[key];
          if (cur === undefined || item.price < cur) sizeMinPrices[key] = item.price;
        };
        if (/\b8\s*(pieds?|ft)\b/.test(sizeText)) updateSizeMin('8ft');
        if (/\b10\s*(pieds?|ft)\b/.test(sizeText)) updateSizeMin('10ft');
        if (/\b20\s*(pieds?|ft)\b/.test(sizeText)) updateSizeMin('20ft');
        if (/\b40\s*(pieds?|ft)\b/.test(sizeText)) updateSizeMin('40hc');
      }
    }
  }

  const totalUnitsCount = catalogItems.length;

  const reviews: CareiReviewItem[] =
    careiData.reviews && careiData.reviews.length > 0
      ? careiData.reviews.map((r) => ({
          id: r.id,
          author: r.reviewerName || 'Client vérifié',
          companyOrCity: 'Client CAREI CONTAINERS',
          rating: r.rating,
          comment: r.comment,
          productLabel: r.product?.title || 'Conteneur CAREI',
        }))
      : CAREI_FALLBACK_REVIEWS;

  return (
    <CareiLandingClient
      catalogItems={catalogItems}
      categoryCounts={categoryCounts}
      categoryMinPrices={categoryMinPrices}
      sizeMinPrices={sizeMinPrices}
      reviews={reviews}
      totalUnitsCount={totalUnitsCount}
    />
  );
}
