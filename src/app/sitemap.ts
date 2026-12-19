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

export const revalidate = 86400;

interface BaseSitemapItem {
  path: string;
  lastModified: string;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: number;
}

const getCachedSitemapBaseItems = unstable_cache(
  async (): Promise<BaseSitemapItem[]> => {
    const contactSettings = await getContactSettings();
    const nowIso = new Date().toISOString();

    const staticItems: BaseSitemapItem[] = [
      { path: '/', lastModified: nowIso, changeFrequency: 'daily', priority: 1.0 },
      { path: '/shop', lastModified: nowIso, changeFrequency: 'daily', priority: 0.9 },
      { path: '/demander-un-devis', lastModified: nowIso, changeFrequency: 'monthly', priority: 0.8 },
      { path: '/faq', lastModified: nowIso, changeFrequency: 'monthly', priority: 0.7 },
      { path: '/blog', lastModified: nowIso, changeFrequency: 'weekly', priority: 0.8 },
      { path: `/${contactSettings.slug}`, lastModified: nowIso, changeFrequency: 'monthly', priority: 0.6 },
      { path: '/sale', lastModified: nowIso, changeFrequency: 'weekly', priority: 0.8 },
      { path: '/new', lastModified: nowIso, changeFrequency: 'weekly', priority: 0.8 },
      { path: '/hot', lastModified: nowIso, changeFrequency: 'weekly', priority: 0.8 },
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
        where: { isPublished: true },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    const productItems: BaseSitemapItem[] = products.map((product) => ({
      path: `/produkt/${product.slug}`,
      lastModified: product.updatedAt.toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    const articleItems: BaseSitemapItem[] = articles.map((article) => ({
      path: `/blog/${article.slug}`,
      lastModified: article.updatedAt.toISOString(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

    const categoryItems: BaseSitemapItem[] = await Promise.all(
      categories
        .filter((c) => c.slug)
        .map(async (category) => ({
          path: await getCategoryCanonicalPath(category as any, categories as any),
          lastModified: nowIso,
          changeFrequency: 'weekly' as const,
          priority: 0.6,
        }))
    );

    const cmsItems: BaseSitemapItem[] = pages
      .filter((page) => page.slug !== 'demander-un-devis' && page.slug !== 'faq')
      .map((page) => ({
        path: `/${page.slug}`,
        lastModified: page.updatedAt.toISOString(),
        changeFrequency: 'monthly',
        priority: 0.5,
      }));

    return [
      ...staticItems,
      ...productItems,
      ...articleItems,
      ...categoryItems,
      ...cmsItems,
    ];
  },
  ['public-sitemap-base-items'],
  { tags: ['products', 'categories', 'articles', 'pages', 'settings'], revalidate: 86400 }
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL.replace(/\/$/, '');
  const allItems = await getCachedSitemapBaseItems();

  const localizedEntries: MetadataRoute.Sitemap = [];
  for (const item of allItems) {
    const languages = buildHreflangAlternates(baseUrl, item.path);
    const lastModified = new Date(item.lastModified);
    for (const locale of SUPPORTED_LOCALES) {
      localizedEntries.push({
        url: `${baseUrl}${localizePath(item.path, locale)}`,
        lastModified,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: {
          languages,
        },
      });
    }
  }

  return localizedEntries;
}
