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
  CAREI_SHOWCASE_LISTINGS,
  getCategoryFallbackImage,
  mapCategorySlugFromName,
  type CareiCatalogItem,
  type CareiCategorySlug,
  type CareiCondition,
  type CareiReviewItem,
} from '@/lib/careiCatalog';

export const revalidate = 1800;

function inferCondition(title: string, attributes: any): CareiCondition {
  const attrStr = attributes ? JSON.stringify(attributes).toLowerCase() : '';
  const combined = `${title.toLowerCase()} ${attrStr}`;
  if (combined.includes('one trip') || combined.includes('1er voyage') || combined.includes('comme neuf')) {
    return '1er Voyage';
  }
  if (combined.includes('occasion')) {
    return 'Occasion';
  }
  return 'Neuf';
}

function inferYear(title: string, attributes: any, createdAt: Date): number {
  const attrYear =
    attributes && typeof attributes === 'object'
      ? Number(attributes.year || attributes.annee || attributes['Année'])
      : NaN;
  if (!Number.isNaN(attrYear) && attrYear >= 2005 && attrYear <= 2030) {
    return attrYear;
  }
  const match = title.match(/\b(201\d|202\d)\b/);
  if (match) return Number(match[1]);
  return new Date(createdAt).getFullYear();
}

function inferSizeLabel(title: string, categorySlug: CareiCategorySlug): string {
  const lower = title.toLowerCase();
  if (lower.includes('40') && (lower.includes('hc') || lower.includes('high cube'))) return '40 pieds HC';
  if (lower.includes('40')) return '40 pieds';
  if (lower.includes('20')) return '20 pieds';
  if (lower.includes('10')) return '10 pieds';
  if (lower.includes('8')) return '8 pieds';
  return categorySlug === 'remorques' ? 'Modèle Pro' : 'Format Standard';
}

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

  // Hydrate CAREI CONTAINERS landing page from live DB when populated, else showcase catalog
  const liveProducts = careiData.products || [];
  const catalogItems: CareiCatalogItem[] =
    liveProducts.length > 0
      ? liveProducts.map((p) => {
          const primaryCat = p.categories[0];
          const categorySlug = mapCategorySlugFromName(
            `${primaryCat?.slug || ''} ${primaryCat?.name || ''} ${p.title}`
          );
          const categoryMeta = CAREI_CATEGORIES.find((c) => c.slug === categorySlug);
          const condition = inferCondition(p.title, p.attributes);
          const year = inferYear(p.title, p.attributes, p.createdAt);
          const sizeLabel = inferSizeLabel(p.title, categorySlug);

          return {
            id: p.id,
            slug: p.slug,
            title: p.title,
            categorySlug,
            categoryName: primaryCat?.name || categoryMeta?.name || 'Conteneurs',
            price: p.price,
            compareAtPrice: p.compareAtPrice,
            condition,
            year,
            sizeLabel,
            dimensions: sizeLabel === '40 pieds HC' ? '12,19 × 2,44 × 2,89 m' : '6,06 × 2,44 × 2,59 m',
            specs: [sizeLabel, condition, p.brand?.name || `${year}`],
            image: p.images?.[0] || getCategoryFallbackImage(categorySlug),
            description: `${p.title} disponible dans notre parc. Contrôle complet avant départ et livraison sur demande.`,
            inStock: true,
            isLiveProduct: true,
            brand: p.brand?.name || undefined,
          };
        })
      : CAREI_SHOWCASE_LISTINGS;

  const categoryCounts: Partial<Record<CareiCategorySlug, number>> = {};
  if (careiData.categories && careiData.categories.length > 0 && liveProducts.length > 0) {
    for (const cat of careiData.categories) {
      const mapped = mapCategorySlugFromName(`${cat.slug || ''} ${cat.name}`);
      categoryCounts[mapped] = (categoryCounts[mapped] || 0) + (cat._count?.products || 0);
    }
  } else {
    for (const cat of CAREI_CATEGORIES) {
      categoryCounts[cat.slug] = cat.fallbackCount;
    }
  }

  const totalUnitsCount =
    liveProducts.length > 0
      ? Math.max(
          liveProducts.length,
          Object.values(categoryCounts).reduce((acc, n) => acc + (n || 0), 0)
        )
      : CAREI_CATEGORIES.reduce((acc, c) => acc + c.fallbackCount, 0);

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
      reviews={reviews}
      totalUnitsCount={totalUnitsCount}
    />
  );
}
