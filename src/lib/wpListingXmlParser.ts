import { mapCategorySlugFromName, CAREI_CATEGORIES } from '@/lib/careiCatalog';
import { slugify, unescapeHtml } from '@/lib/utils';

export interface ParsedWpListingProduct {
  id: number | string;
  name: string;
  slug: string;
  type: 'simple';
  description: string;
  short_description: string;
  price: number;
  regular_price: number;
  sale_price: number;
  stock: number;
  images: string[];
  categories: Array<{ name: string; slug: string }>;
  meta_title: string;
  meta_description: string;
  gtin: string | null;
  brand: string;
  attributes: Record<string, string>;
  post_type?: string;
}

export interface ParsedWpBackupPayload {
  exported_at: string;
  site_url: string;
  products: ParsedWpListingProduct[];
  pages: Array<{ title: string; slug: string; content: string; excerpt: string }>;
  articles: Array<{ title: string; slug: string; content: string; excerpt: string; image: string | null }>;
  reviews: any[];
  orders: any[];
  shipping: any[];
  stats: {
    detectedPostTypes: string[];
    attachmentsCount: number;
    imagesResolvedCount: number;
  };
}

const IGNORED_POST_TYPES = new Set([
  'attachment',
  'revision',
  'nav_menu_item',
  'custom_css',
  'customize_changeset',
  'oembed_cache',
  'user_request',
  'wp_block',
  'wp_template',
  'wp_template_part',
  'wp_navigation',
  'wp_global_styles',
  'elementor_library',
  'e-landing-page',
  'wpcf7_contact_form',
  'mc4wp-form',
  'acf-field',
  'acf-field-group',
  'vehica_template',
  'vehica_field',
  'vehica_config',
  'vehica_custom_field',
  'shop_order',
  'shop_coupon',
]);

function getChildElements(parent: Element, localName: string, prefixedName?: string): Element[] {
  const byNs = Array.from(parent.getElementsByTagNameNS('*', localName));
  if (byNs.length > 0) return byNs;
  if (prefixedName) {
    const byPrefixed = Array.from(parent.getElementsByTagName(prefixedName));
    if (byPrefixed.length > 0) return byPrefixed;
  }
  return Array.from(parent.getElementsByTagName(localName));
}

function getTagText(parent: Element, localName: string, prefixedName?: string): string {
  const direct = getChildElements(parent, localName, prefixedName);
  return direct[0]?.textContent?.trim() || '';
}

function cleanListingTitle(rawTitle: string): string {
  const decoded = unescapeHtml(rawTitle || '').trim();
  if (!decoded) return '';
  const hyphenCount = (decoded.match(/-/g) || []).length;
  const spaceCount = (decoded.match(/\s/g) || []).length;
  // Normalize raw slug-like titles e.g. "Remorque-CHEVAL-LIBERTE-Debon-C500-2017"
  if (hyphenCount >= 3 && spaceCount <= 1) {
    return decoded
      .replace(/-+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  return decoded.replace(/\s+/g, ' ').trim();
}

function stripHtmlToExcerpt(html: string, maxLen = 158): string {
  const clean = unescapeHtml(html || '')
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trim()}…`;
}

function parseEuroNumber(raw: string): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!/\d/.test(trimmed)) return null;
  // Strip currency & spaces; handle "2 700", "2.700", "2,700.00", "2700,50"
  let cleaned = trimmed.replace(/[^\d.,]/g, '');
  if (!cleaned) return null;

  const hasComma = cleaned.includes(',');
  const hasDot = cleaned.includes('.');

  if (hasComma && hasDot) {
    // Whichever appears last is decimal separator
    if (cleaned.lastIndexOf(',') > cleaned.lastIndexOf('.')) {
      cleaned = cleaned.replace(/\./g, '').replace(',', '.');
    } else {
      cleaned = cleaned.replace(/,/g, '');
    }
  } else if (hasComma) {
    // "2,700" vs "2700,50"
    const parts = cleaned.split(',');
    if (parts.length === 2 && parts[1].length === 3 && Number(parts[0]) >= 1) {
      cleaned = parts.join('');
    } else {
      cleaned = cleaned.replace(',', '.');
    }
  } else if (hasDot) {
    const parts = cleaned.split('.');
    if (parts.length === 2 && parts[1].length === 3 && Number(parts[0]) >= 1) {
      cleaned = parts.join('');
    }
  }

  const num = Number(cleaned);
  if (!Number.isFinite(num) || num <= 0) return null;
  return Math.round(num * 100) / 100;
}

function extractPriceFromMeta(metaMap: Map<string, string[]>): number {
  const priorityKeys = [
    '_price',
    'price',
    'vehica_price',
    'listing_price',
    '_regular_price',
    'regular_price',
    'prix',
    '_listing_price',
  ];

  for (const key of priorityKeys) {
    const vals = metaMap.get(key);
    if (!vals) continue;
    for (const v of vals) {
      const parsed = parseEuroNumber(v);
      if (parsed && parsed > 0) return parsed;
    }
  }

  // Fallback: inspect dynamic Vehica / custom field keys containing price/prix/tarif
  for (const [key, vals] of metaMap.entries()) {
    const lowerKey = key.toLowerCase();
    if (
      lowerKey.includes('price') ||
      lowerKey.includes('prix') ||
      lowerKey.includes('tarif') ||
      lowerKey.includes('cost')
    ) {
      for (const v of vals) {
        const parsed = parseEuroNumber(v);
        if (parsed && parsed >= 50 && parsed <= 500000) {
          return parsed;
        }
      }
    }
  }

  // Vehica often stores price in numeric meta keys like vehica_currency_123 or vehica_14_0
  for (const [key, vals] of metaMap.entries()) {
    if (!key.startsWith('vehica_') || key.includes('gallery') || key.includes('image')) continue;
    for (const v of vals) {
      const trimmed = v.trim();
      if (/^\d{3,6}([.,]\d{1,2})?$/.test(trimmed)) {
        const parsed = parseEuroNumber(trimmed);
        if (parsed && parsed >= 200 && parsed <= 100000 && (parsed < 1990 || parsed > 2030)) {
          return parsed;
        }
      }
    }
  }

  return 0;
}

function extractImageIdsFromValue(val: string): string[] {
  const trimmed = (val || '').trim();
  if (!trimmed) return [];

  if (/^\d+$/.test(trimmed)) {
    return [trimmed];
  }

  // Comma-separated IDs: "101,102,103"
  if (/^\d+(\s*,\s*\d+)+$/.test(trimmed)) {
    return trimmed.split(',').map((s) => s.trim()).filter(Boolean);
  }

  // JSON array of numbers or strings: [101, 102]
  if (trimmed.startsWith('[')) {
    try {
      const arr = JSON.parse(trimmed);
      if (Array.isArray(arr)) {
        return arr.map((x) => String(x)).filter((x) => /^\d+$/.test(x));
      }
    } catch {
      // ignore
    }
  }

  // PHP serialized array: a:3:{i:0;i:101;...} or s:3:"101";
  if (trimmed.startsWith('a:') || trimmed.includes('i:') || trimmed.includes('s:')) {
    const ids: string[] = [];
    const strMatches = trimmed.matchAll(/s:\d+:"(\d+)"/g);
    for (const m of strMatches) {
      ids.push(m[1]);
    }
    if (ids.length > 0) return ids;

    // Extract value integers (every odd i:X pair in serialized indexed array)
    const intMatches = Array.from(trimmed.matchAll(/i:(\d+);/g)).map((m) => m[1]);
    if (intMatches.length >= 2) {
      for (let i = 1; i < intMatches.length; i += 2) {
        if (Number(intMatches[i]) > 10) ids.push(intMatches[i]);
      }
      if (ids.length > 0) return ids;
    }
  }

  return [];
}

function extractDirectImageUrls(text: string): string[] {
  const matches = text.match(/https?:\/\/[^\s"'<>]+\.(?:jpg|jpeg|png|webp|avif)(?:\?[^\s"'<>]*)?/gi) || [];
  return matches.filter((u) => !u.includes('-150x150.') && !u.includes('-100x100.'));
}

function detectBrand(title: string, taxonomies: Array<{ domain: string; name: string }>): string {
  const taxBrand = taxonomies.find(
    (t) =>
      t.domain.includes('brand') ||
      t.domain.includes('make') ||
      t.domain.includes('marque') ||
      t.domain.includes('manufacturer')
  );
  if (taxBrand?.name) return unescapeHtml(taxBrand.name).trim();

  const lower = title.toLowerCase();
  if (lower.includes('cheval liberté') || lower.includes('cheval liberte')) return 'Cheval Liberté';
  if (lower.includes('debon')) return 'Debon';
  if (lower.includes('carrier')) return 'Carrier';
  if (lower.includes('thermo king')) return 'Thermo King';
  if (lower.includes('daikin')) return 'Daikin';
  if (lower.includes('starcool')) return 'StarCool';
  return 'CAREI CONTAINERS';
}

function detectCondition(title: string, taxonomies: Array<{ domain: string; name: string }>, metaMap: Map<string, string[]>): string {
  const allText = [
    title,
    ...taxonomies.map((t) => t.name),
    ...(metaMap.get('condition') || []),
    ...(metaMap.get('etat') || []),
    ...(metaMap.get('vehica_condition') || []),
  ]
    .join(' ')
    .toLowerCase();

  if (allText.includes('one trip') || allText.includes('1er voyage') || allText.includes('premier voyage') || allText.includes('comme neuf')) {
    return '1er Voyage';
  }
  if (allText.includes('occasion') || allText.includes('used')) {
    return 'Occasion';
  }
  return 'Neuf';
}

function detectYear(title: string, metaMap: Map<string, string[]>): string {
  for (const k of ['year', 'annee', 'année', 'vehica_year', '_year']) {
    const val = metaMap.get(k)?.[0];
    if (val && /^(200\d|201\d|202\d)$/.test(val.trim())) {
      return val.trim();
    }
  }
  const m = title.match(/\b(200\d|201\d|202\d)\b/);
  return m ? m[1] : '';
}

function detectSize(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('40') && (lower.includes('hc') || lower.includes('high cube'))) return '40 pieds High Cube';
  if (lower.includes('40')) return '40 pieds';
  if (lower.includes('20')) return '20 pieds';
  if (lower.includes('10')) return '10 pieds';
  if (lower.includes('8')) return '8 pieds';
  return '';
}

export function parseWordPressListingXml(xmlText: string): ParsedWpBackupPayload {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'text/xml');
  const parserError = doc.querySelector('parsererror');
  if (parserError) {
    throw new Error('Fichier XML WordPress invalide ou tronqué.');
  }

  const siteUrl =
    doc.querySelector('channel > link')?.textContent?.trim() ||
    doc.querySelector('channel > wp\\:base_site_url')?.textContent?.trim() ||
    'https://careicontainers.com';

  const items = Array.from(doc.querySelectorAll('channel > item'));

  // Pass 1: Build attachment map (ID -> URL)
  const attachmentMap = new Map<string, string>();
  for (const item of items) {
    const postType = getTagText(item, 'post_type', 'wp:post_type');
    if (postType === 'attachment') {
      const postId = getTagText(item, 'post_id', 'wp:post_id');
      const attUrl =
        getTagText(item, 'attachment_url', 'wp:attachment_url') ||
        getTagText(item, 'guid');
      if (postId && attUrl) {
        attachmentMap.set(postId, attUrl);
      }
    }
  }

  const products: ParsedWpListingProduct[] = [];
  const pages: ParsedWpBackupPayload['pages'] = [];
  const articles: ParsedWpBackupPayload['articles'] = [];
  const detectedPostTypes = new Set<string>();
  let imagesResolvedCount = 0;

  for (const item of items) {
    const postType = getTagText(item, 'post_type', 'wp:post_type');
    const status = getTagText(item, 'status', 'wp:status');
    if (!postType || IGNORED_POST_TYPES.has(postType)) continue;
    if (status && status !== 'publish' && status !== 'private') continue;

    detectedPostTypes.add(postType);

    const postId = getTagText(item, 'post_id', 'wp:post_id') || String(products.length + 1);
    const rawTitle = getTagText(item, 'title');
    const cleanTitle = cleanListingTitle(rawTitle);
    const rawSlug = getTagText(item, 'post_name', 'wp:post_name');
    const slug = rawSlug ? decodeURIComponent(rawSlug) : slugify(cleanTitle);
    const content = getTagText(item, 'encoded', 'content:encoded');
    const excerpt = getTagText(item, 'encoded', 'excerpt:encoded');

    // Collect postmeta
    const metaMap = new Map<string, string[]>();
    const postMetaNodes = getChildElements(item, 'postmeta', 'wp:postmeta');
    for (const pm of postMetaNodes) {
      const k = getTagText(pm, 'meta_key', 'wp:meta_key');
      const v = getTagText(pm, 'meta_value', 'wp:meta_value');
      if (!k || !v) continue;
      if (!metaMap.has(k)) metaMap.set(k, []);
      metaMap.get(k)!.push(v);
    }

    // Resolve thumbnail
    const thumbId = metaMap.get('_thumbnail_id')?.[0]?.trim();
    const thumbUrl = thumbId ? attachmentMap.get(thumbId) || null : null;

    if (postType === 'page') {
      if (cleanTitle && slug) {
        pages.push({ title: cleanTitle, slug, content, excerpt });
      }
      continue;
    }

    if (postType === 'post') {
      if (cleanTitle && slug) {
        articles.push({ title: cleanTitle, slug, content, excerpt, image: thumbUrl });
      }
      continue;
    }

    // Any listing/product CPT (vehica_car, listing, hp_listing, product, etc.)
    if (!cleanTitle) continue;

    const taxonomies = Array.from(item.querySelectorAll('category')).map((catEl) => ({
      domain: (catEl.getAttribute('domain') || '').toLowerCase(),
      nicename: catEl.getAttribute('nicename') || '',
      name: unescapeHtml(catEl.textContent || '').trim(),
    }));

    // Collect images: _thumbnail_id + gallery/image/media meta keys + direct URLs
    const imageUrlSet = new Set<string>();
    if (thumbUrl) imageUrlSet.add(thumbUrl);

    for (const [key, vals] of metaMap.entries()) {
      const lk = key.toLowerCase();
      const isImageField =
        lk.includes('gallery') ||
        lk.includes('image') ||
        lk.includes('photo') ||
        lk.includes('media') ||
        lk === '_product_image_gallery' ||
        lk.startsWith('vehica_');

      if (!isImageField) continue;

      for (const v of vals) {
        for (const id of extractImageIdsFromValue(v)) {
          const resolved = attachmentMap.get(id);
          if (resolved) imageUrlSet.add(resolved);
        }
        for (const u of extractDirectImageUrls(v)) {
          imageUrlSet.add(u);
        }
      }
    }

    for (const u of extractDirectImageUrls(content)) {
      imageUrlSet.add(u);
    }

    const images = Array.from(imageUrlSet);
    imagesResolvedCount += images.length;

    // Categories resolution
    const rawCats = taxonomies.filter(
      (t) =>
        t.name &&
        !t.domain.includes('tag') &&
        !t.domain.includes('condition') &&
        !t.domain.includes('offer') &&
        !t.domain.includes('status')
    );

    const mappedSlug = mapCategorySlugFromName(
      `${rawCats.map((c) => c.name).join(' ')} ${cleanTitle}`
    );
    const careiCat = CAREI_CATEGORIES.find((c) => c.slug === mappedSlug);

    const categories =
      rawCats.length > 0
        ? rawCats.map((c) => ({
            name: c.name,
            slug: c.nicename || slugify(c.name),
          }))
        : careiCat
          ? [{ name: careiCat.name, slug: careiCat.slug }]
          : [{ name: 'Conteneurs Maritimes', slug: 'conteneurs-maritimes' }];

    const price = extractPriceFromMeta(metaMap);
    const brand = detectBrand(cleanTitle, taxonomies);
    const condition = detectCondition(cleanTitle, taxonomies, metaMap);
    const year = detectYear(cleanTitle, metaMap);
    const size = detectSize(cleanTitle);

    const rankTitle = metaMap.get('rank_math_title')?.[0] || metaMap.get('_yoast_wpseo_title')?.[0] || '';
    const rankDesc = metaMap.get('rank_math_description')?.[0] || metaMap.get('_yoast_wpseo_metadesc')?.[0] || '';
    const gtin =
      metaMap.get('_gtin')?.[0] ||
      metaMap.get('gtin')?.[0] ||
      metaMap.get('_ean')?.[0] ||
      metaMap.get('ean')?.[0] ||
      null;

    const attributes: Record<string, string> = {
      État: condition,
      Marque: brand,
    };
    if (year) attributes['Année'] = year;
    if (size) attributes['Format'] = size;

    const generatedShortDesc =
      stripHtmlToExcerpt(excerpt || content, 220) ||
      `${cleanTitle} (${condition}${year ? ` • ${year}` : ''}) disponible chez CAREI CONTAINERS. Livraison avec camion-grue partout en France.`;

    products.push({
      id: Number(postId) || postId,
      name: cleanTitle,
      slug,
      type: 'simple',
      description: content || `<p>${generatedShortDesc}</p>`,
      short_description: generatedShortDesc,
      price,
      regular_price: price,
      sale_price: 0,
      stock: 5,
      images,
      categories,
      meta_title: rankTitle ? unescapeHtml(rankTitle).trim() : `${cleanTitle} | CAREI CONTAINERS`,
      meta_description: rankDesc
        ? unescapeHtml(rankDesc).trim()
        : stripHtmlToExcerpt(generatedShortDesc, 158),
      gtin,
      brand,
      attributes,
      post_type: postType,
    });
  }

  return {
    exported_at: new Date().toISOString(),
    site_url: siteUrl,
    products,
    pages,
    articles,
    reviews: [],
    orders: [],
    shipping: [],
    stats: {
      detectedPostTypes: Array.from(detectedPostTypes),
      attachmentsCount: attachmentMap.size,
      imagesResolvedCount,
    },
  };
}
