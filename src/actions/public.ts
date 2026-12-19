'use server';

import prisma from '@/lib/prisma';
import { unstable_cache } from 'next/cache';
import { PRODUCT_CARD_SELECT } from '@/lib/cache';

export const getBestDeals = unstable_cache(
  async () => {
    const items = await prisma.product.findMany({
      where: { isDealOfTheDay: true, isDeleted: false },
      select: PRODUCT_CARD_SELECT,
      take: 4,
      orderBy: { createdAt: 'desc' }
    });
    return items.map((p) => ({ ...p, images: Array.isArray(p.images) ? p.images.slice(0, 2) : [] }));
  },
  ['public-best-deals'],
  { tags: ['products'], revalidate: 86400 }
);

export const getBestSellers = unstable_cache(
  async () => {
    const items = await prisma.product.findMany({
      where: { isBestSeller: true, isDeleted: false },
      select: PRODUCT_CARD_SELECT,
      take: 10,
      orderBy: { createdAt: 'desc' }
    });
    return items.map((p) => ({ ...p, images: Array.isArray(p.images) ? p.images.slice(0, 2) : [] }));
  },
  ['public-best-sellers'],
  { tags: ['products'], revalidate: 86400 }
);

export const getFilteredProducts = async (filterType: string, categoryId?: string, limit: number = 8, productIds?: string[]) => {
  return unstable_cache(
    async () => {
      if (filterType === 'MANUAL' && productIds && productIds.length > 0) {
        const products = await prisma.product.findMany({
          where: { id: { in: productIds }, isDeleted: false },
          select: PRODUCT_CARD_SELECT,
          take: limit,
        });
        return products
          .sort((a, b) => productIds.indexOf(a.id) - productIds.indexOf(b.id))
          .map((p) => ({ ...p, images: Array.isArray(p.images) ? p.images.slice(0, 2) : [] }));
      }

      let where: any = { isDeleted: false };
      let orderBy: any = { createdAt: 'desc' };

      if (filterType === 'ON_SALE') {
        where.isDealOfTheDay = true;
      } else if (filterType === 'POPULAR') {
        where.isBestSeller = true;
      }

      // Always apply category filter when categoryId is provided
      if (categoryId) {
        where.categories = { some: { id: categoryId } };
      }

      const items = await prisma.product.findMany({
        where,
        select: PRODUCT_CARD_SELECT,
        take: limit,
        orderBy
      });
      return items.map((p) => ({ ...p, images: Array.isArray(p.images) ? p.images.slice(0, 2) : [] }));
    },
    ['filtered-products', filterType, categoryId || 'all', limit.toString(), (productIds || []).join(',')],
    { tags: ['products'], revalidate: 86400 }
  )();
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function searchProducts(query: string, categoryId?: string, limit: number = 5) {
  const safeQuery = String(query || '').trim().slice(0, 100);
  if (!safeQuery) return [];

  const safeLimit = Math.min(Math.max(1, Number(limit) || 5), 20);
  const { buildProductSearchWhere } = await import('@/lib/productSearch');
  const where = buildProductSearchWhere(safeQuery, categoryId);

  return await prisma.product.findMany({
    where,
    select: {
      id: true,
      title: true,
      price: true,
      compareAtPrice: true,
      images: true,
      slug: true,
    },
    take: safeLimit,
  });
}

export async function getProductsByIds(ids: string[]) {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const safeIds = ids.slice(0, 50).filter(id => typeof id === 'string' && UUID_REGEX.test(id));
  if (safeIds.length === 0) return [];
  
  const items = await prisma.product.findMany({
    where: {
      id: { in: safeIds },
      isDeleted: false,
    },
    select: PRODUCT_CARD_SELECT,
  });
  return items.map((p) => ({ ...p, images: Array.isArray(p.images) ? p.images.slice(0, 2) : [] }));
}
