import { MetadataRoute } from 'next';
import { unstable_cache } from 'next/cache';
import prisma from '@/lib/prisma';
import { getContactSettings } from '@/actions/contactSettings';
import { SITE_URL } from '@/lib/site';
import { getCategoryCanonicalPath } from '@/lib/categories';
import {
  SUPPORTED_LOCALES,
  buildHreflangAlternates,
  localizePath,
} from '@/i18n/config';

export const revalidate = 3600;

interface BaseSitemapItem {
  path: string;
  lastModified: Date;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: number;
}

const getCachedSitemapEntries = unstable_cache(
  async (): Promise<MetadataRoute.Sitemap> => {
    const baseUrl = SITE_URL.replace(/\/$/, '');
    const contactSettings = await getContactSettings();

    const staticItems: BaseSitemapItem[] = [
      { path: '/', lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
      { path: '/shop', lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
      { path: '/demander-un-devis', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
      { path: '/faq', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
      { path: '/blog', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
      { path: `/${contactSettings.slug}`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
      { path: '/sale', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
      { path: '/new', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
      { path: '/hot', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ];

    const [products, articles, categories, pages] = await Promise.all([
      prisma.product.findMany({
        where: { isDeleted: false },
        select: { slug: true, updatedAt: true },
      }),
      prisma.article.findMany({
        where: { isPublished: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.category.findMany({
        select: { id: true, name: true, slug: true, parentId: true },
      }),
      prisma.page.findMany({
        select: { slug: true, updatedAt: true },
      }),
    ]);

    const productItems: BaseSitemapItem[] = products.map((product) => ({
      path: `/produkt/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    const articleItems: BaseSitemapItem[] = articles.map((article) => ({
      path: `/blog/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

    const categoryItems: BaseSitemapItem[] = await Promise.all(
      categories
        .filter((c) => c.slug)
        .map(async (category) => ({
          path: await getCategoryCanonicalPath(category as any, categories as any),
          lastModified: new Date(),
          changeFrequency: 'weekly' as const,
          priority: 0.6,
        }))
    );

    const cmsItems: BaseSitemapItem[] = pages
      .filter((page) => page.slug !== 'demander-un-devis' && page.slug !== 'faq')
      .map((page) => ({
        path: `/${page.slug}`,
        lastModified: page.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.5,
      }));

    const allItems = [
      ...staticItems,
      ...productItems,
      ...articleItems,
      ...categoryItems,
      ...cmsItems,
    ];

    const localizedEntries: MetadataRoute.Sitemap = [];
    for (const item of allItems) {
      const languages = buildHreflangAlternates(baseUrl, item.path);
      for (const locale of SUPPORTED_LOCALES) {
        localizedEntries.push({
          url: `${baseUrl}${localizePath(item.path, locale)}`,
          lastModified: item.lastModified,
          changeFrequency: item.changeFrequency,
          priority: item.priority,
          alternates: {
            languages,
          },
        });
      }
    }

    return localizedEntries;
  },
  ['public-sitemap-xml-i18n'],
  { tags: ['products', 'categories', 'articles', 'settings'], revalidate: 3600 }
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return getCachedSitemapEntries();
}
