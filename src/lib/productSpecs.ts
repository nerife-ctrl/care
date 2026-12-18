import type { CareiDictionary } from '@/i18n/dictionaries/types';

export type ConditionTone = 'new' | 'onetrip' | 'used';

export interface CareiProductSpecs {
  condition: string;
  conditionTone: ConditionTone;
  typeLabel: string;
  typeValue: string;
  color: string;
  warranty: string;
  stockCount: number | null;
  stockText: string;
  inStock: boolean;
}

const COLOR_MAP: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\bgris\s+anthracite\b|\banthracite\b|\bral\s*7016\b/i, label: 'Gris anthracite (RAL 7016)' },
  { pattern: /\bbleu\s+gentiane\b|\bral\s*5010\b/i, label: 'Bleu gentiane (RAL 5010)' },
  { pattern: /\bbleu\s+marine\b|\bral\s*5013\b/i, label: 'Bleu marine' },
  { pattern: /\bbleu\s+clair\b/i, label: 'Bleu clair' },
  { pattern: /\bbleu\s+fonc[ée]\b/i, label: 'Bleu foncé' },
  { pattern: /\bvert\s+sapin\b|\bral\s*6009\b/i, label: 'Vert sapin (RAL 6009)' },
  { pattern: /\bvert\s+mousse\b|\bral\s*6005\b/i, label: 'Vert mousse (RAL 6005)' },
  { pattern: /\bvert\s+olive\b|\bral\s*6003\b/i, label: 'Vert olive' },
  { pattern: /\brouge\s+bordeaux\b|\brouge\s+oxyde\b/i, label: 'Rouge oxyde / Bordeaux' },
  { pattern: /\bblanc\s+pur\b|\bral\s*9010\b/i, label: 'Blanc pur (RAL 9010)' },
  { pattern: /\bgris\s+clair\b|\bral\s*7035\b/i, label: 'Gris clair (RAL 7035)' },
  { pattern: /\bgris\b/i, label: 'Gris' },
  { pattern: /\bbleu\b/i, label: 'Bleu' },
  { pattern: /\bvert\b/i, label: 'Vert' },
  { pattern: /\bblanc\b/i, label: 'Blanc' },
  { pattern: /\bnoir\b/i, label: 'Noir' },
  { pattern: /\bbeige\b/i, label: 'Beige / Ivoire' },
  { pattern: /\bivoire\b/i, label: 'Ivoire' },
  { pattern: /\bjaune\b/i, label: 'Jaune' },
  { pattern: /\brouge\b/i, label: 'Rouge' },
  { pattern: /\bmarron\b/i, label: 'Marron' },
  { pattern: /\bral\s*\d{4}\b/i, label: '' },
];

function getAttributeRecord(rawAttributes: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (!rawAttributes) return result;

  if (Array.isArray(rawAttributes)) {
    for (const item of rawAttributes) {
      if (item && typeof item === 'object' && 'name' in item) {
        const key = String((item as any).name || '').trim().toLowerCase();
        const opts = (item as any).options;
        const val = Array.isArray(opts) ? opts[0] : opts;
        if (key && val) {
          result[key] = String(val).trim();
        }
      }
    }
    return result;
  }

  if (typeof rawAttributes === 'object') {
    for (const [k, v] of Object.entries(rawAttributes as Record<string, unknown>)) {
      if (v !== null && v !== undefined && String(v).trim()) {
        result[k.trim().toLowerCase()] = String(v).trim();
      }
    }
  }
  return result;
}

function findAttr(attrs: Record<string, string>, keys: string[]): string | undefined {
  for (const k of keys) {
    if (attrs[k]) return attrs[k];
  }
  return undefined;
}

export function extractCareiProductSpecs(
  product: {
    title?: string | null;
    description?: string | null;
    shortDescription?: string | null;
    stock?: number | null;
    attributes?: unknown;
    categories?: Array<{ name?: string | null; slug?: string | null }> | null;
  },
  dict: CareiDictionary,
  overrideStock?: number | null
): CareiProductSpecs {
  const ps = dict.productSpecs;
  const attrs = getAttributeRecord(product.attributes);
  const title = product.title || '';
  const strippedDesc = (product.description || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const catText = (product.categories || [])
    .map((c) => `${c?.name || ''} ${c?.slug || ''}`)
    .join(' ')
    .toLowerCase();
  const combinedText = `${title} ${strippedDesc}`.toLowerCase();

  // 1. Condition (État)
  const rawCondition = findAttr(attrs, ['état', 'etat', 'condition', 'zustand', 'stand']);
  let conditionTone: ConditionTone = 'new';
  const condSource = (rawCondition || title).toLowerCase();
  if (
    condSource.includes('1er voyage') ||
    condSource.includes('one trip') ||
    condSource.includes('first trip')
  ) {
    conditionTone = 'onetrip';
  } else if (
    condSource.includes('occasion') ||
    condSource.includes('used') ||
    condSource.includes('gebraucht') ||
    condSource.includes('brukt') ||
    condSource.includes('brugt') ||
    condSource.includes('használt')
  ) {
    conditionTone = 'used';
  } else {
    conditionTone = 'new';
  }

  const condition =
    conditionTone === 'onetrip'
      ? dict.catalog.conditionLabels['1er Voyage']
      : conditionTone === 'used'
        ? dict.catalog.conditionLabels.Occasion
        : dict.catalog.conditionLabels.Neuf;

  // 2. Container / Model Type
  const explicitType = findAttr(attrs, ['type', 'type de conteneur', 'containertyp', 'container type']);
  const isTrailerOrHorse =
    /remorque|van\s*chev|cheval\s*libert|debon|böckmann|bockmann|ifor\s*williams|lider|trailer|anhänger|tilhenger/i.test(
      `${title} ${catText}`
    );
  const isAccessory = /cadenas|serrure|verrou|lock|accessoire/i.test(`${title} ${catText}`);
  const isContainer = !isTrailerOrHorse && !isAccessory;

  let typeValue = ps.typeStandard;
  if (explicitType) {
    typeValue = explicitType;
  } else if (isAccessory) {
    typeValue = ps.typeAccessory;
  } else if (isTrailerOrHorse) {
    if (/van\s*chev|cheval\s*libert|horse|pferde|heste|hest/i.test(title)) {
      typeValue = ps.typeHorseTrailer;
    } else if (/benne|kiper|kipper|tipper/i.test(title)) {
      typeValue = ps.typeTipperTrailer;
    } else if (/fourgon|roadster|box|koffer/i.test(title)) {
      typeValue = ps.typeBoxTrailer;
    } else {
      typeValue = ps.typeTrailer;
    }
  } else if (/offshore|dnv/i.test(`${title} ${catText}`)) {
    typeValue = ps.typeOffshore;
  } else if (/frigorifique|réfrigéré|refrigere|reefer/i.test(`${title} ${catText}`)) {
    typeValue = ps.typeReefer;
  } else if (/high\s*cube|\bhc\b/i.test(title)) {
    typeValue = ps.typeHighCube;
  } else if (/open\s*top/i.test(title)) {
    typeValue = ps.typeOpenTop;
  } else if (/open\s*side|side\s*door/i.test(title)) {
    typeValue = ps.typeOpenSide;
  } else if (/double\s*porte|double\s*door|tunnel/i.test(title)) {
    typeValue = ps.typeDoubleDoor;
  } else if (/bungalow|bureau|vestiaire|modulaire|habitat|tiny/i.test(`${title} ${catText}`)) {
    typeValue = ps.typeModular;
  } else if (/isol[ée]/i.test(`${title} ${catText}`)) {
    typeValue = ps.typeInsulated;
  } else {
    typeValue = ps.typeStandard;
  }

  const typeLabel = isContainer ? ps.typeLabel : ps.vehicleTypeLabel;

  // 3. Color
  const explicitColor = findAttr(attrs, ['couleur', 'color', 'farbe', 'farve', 'szín', 'farge']);
  let color = explicitColor || '';
  if (!color) {
    for (const entry of COLOR_MAP) {
      const m = title.match(entry.pattern) || strippedDesc.match(entry.pattern);
      if (m) {
        color = entry.label || m[0].toUpperCase();
        break;
      }
    }
  }
  if (!color) {
    color = ps.defaultColor;
  }

  // 4. Warranty (Garantie)
  const explicitWarranty = findAttr(attrs, ['garantie', 'warranty', 'garancia']);
  let warranty = explicitWarranty || '';
  if (!warranty) {
    const wMatch = strippedDesc.match(/garantie[^.:\n]{0,45}?(\d+\s*(?:an|ans|mois|months?|years?|jahre?|år|év))/i);
    if (wMatch) {
      warranty = wMatch[1].trim();
    } else if (isTrailerOrHorse) {
      warranty = conditionTone === 'used' ? ps.warrantyUsed : ps.warrantyTrailer;
    } else if (conditionTone === 'used') {
      warranty = ps.warrantyUsed;
    } else if (conditionTone === 'onetrip') {
      warranty = ps.warrantyOneTrip;
    } else {
      warranty = ps.warrantyNew;
    }
  }

  // 5. Stock count
  const stockCount = overrideStock !== undefined ? overrideStock : product.stock ?? null;
  const inStock = stockCount === null ? true : stockCount > 0;
  const stockText =
    stockCount === null
      ? ps.onOrder
      : stockCount > 0
        ? ps.inStockUnits.replace('{count}', String(stockCount))
        : ps.outOfStock;

  return {
    condition,
    conditionTone,
    typeLabel,
    typeValue,
    color,
    warranty,
    stockCount,
    stockText,
    inStock,
  };
}
