const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const STOP_WORDS = new Set([
  'de',
  'du',
  'des',
  'la',
  'le',
  'les',
  'un',
  'une',
  'et',
  'en',
  'au',
  'aux',
  'pour',
  'avec',
]);

const TOKEN_SYNONYMS: Record<string, string[]> = {
  van: ['van', 'cheval', 'chevaux'],
  horsebox: ['van', 'cheval', 'chevaux'],
  cheval: ['cheval', 'chevaux'],
  chevaux: ['cheval', 'chevaux'],
  horse: ['cheval', 'chevaux'],
  pferde: ['cheval', 'chevaux'],
  heste: ['cheval', 'chevaux'],
  lo: ['cheval', 'chevaux'],
  liberte: ['liberte', 'liberté'],
  frigorifique: ['frigorifique', 'réfrigéré', 'refrigere', 'reefer'],
  refrigere: ['frigorifique', 'réfrigéré', 'refrigere', 'reefer'],
  reefer: ['frigorifique', 'réfrigéré', 'refrigere', 'reefer'],
  kuhl: ['frigorifique', 'réfrigéré', 'refrigere', 'reefer'],
  kole: ['frigorifique', 'réfrigéré', 'refrigere', 'reefer'],
  huto: ['frigorifique', 'réfrigéré', 'refrigere', 'reefer'],
  kjole: ['frigorifique', 'réfrigéré', 'refrigere', 'reefer'],
  bungalow: ['bungalow', 'modulaire', 'bureau', 'vestiaire'],
  modulaire: ['bungalow', 'modulaire', 'bureau', 'vestiaire'],
  modular: ['bungalow', 'modulaire', 'bureau', 'vestiaire'],
  cabin: ['bungalow', 'modulaire', 'bureau', 'vestiaire'],
  buro: ['bungalow', 'modulaire', 'bureau', 'vestiaire'],
  kontor: ['bungalow', 'modulaire', 'bureau', 'vestiaire'],
  iroda: ['bungalow', 'modulaire', 'bureau', 'vestiaire'],
  remorque: ['remorque', 'debon', 'böckmann', 'bockmann'],
  trailer: ['remorque', 'debon', 'böckmann', 'bockmann'],
  anhanger: ['remorque', 'debon', 'böckmann', 'bockmann'],
  tilhenger: ['remorque', 'debon', 'böckmann', 'bockmann'],
  utanfuto: ['remorque', 'debon', 'böckmann', 'bockmann'],
  conteneur: ['conteneur', 'container'],
  container: ['conteneur', 'container'],
  kontener: ['conteneur', 'container'],
  socontainer: ['conteneur', 'container'],
  sjocontainer: ['conteneur', 'container'],
  pieds: ['pieds', 'pied'],
  pied: ['pieds', 'pied'],
  ft: ['pieds', 'pied'],
  fuss: ['pieds', 'pied'],
  fod: ['pieds', 'pied'],
  fot: ['pieds', 'pied'],
  lab: ['pieds', 'pied'],
  isole: ['isolé', 'isole'],
  insulated: ['isolé', 'isole'],
  isoliert: ['isolé', 'isole'],
  isoleret: ['isolé', 'isole'],
  isolert: ['isolé', 'isole'],
  szigetelt: ['isolé', 'isole'],
};

function stripAccents(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function tokenizeQuery(rawQuery: string): string[] {
  const normalized = rawQuery
    .trim()
    .slice(0, 100)
    .replace(/(\d+)\s*(?:'|ft|fus?s|fod|fot)\b/gi, '$1 pieds')
    .replace(/(\d+)\s*(?:pieds?|pds)\b/gi, '$1 pieds');

  const rawTokens = normalized
    .split(/[,\s+/–-]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  const filtered = rawTokens.filter((t) => {
    const lower = stripAccents(t.toLowerCase());
    if (STOP_WORDS.has(lower)) return false;
    return lower.length >= 2 || /^\d+$/.test(lower);
  });

  if (filtered.length > 0) return filtered;
  return rawTokens.filter((t) => t.length >= 1);
}

function getTokenVariants(token: string): string[] {
  const lower = token.toLowerCase();
  const ascii = stripAccents(lower);
  const variants = new Set<string>([token, lower, ascii]);

  const synonyms = TOKEN_SYNONYMS[ascii] || TOKEN_SYNONYMS[lower];
  if (synonyms) {
    for (const s of synonyms) {
      variants.add(s);
    }
  }

  return Array.from(variants).filter(Boolean);
}

export function buildProductSearchWhere(rawQuery: string, categoryId?: string): any {
  const where: any = {
    isDeleted: false,
  };

  if (categoryId && categoryId !== 'all' && UUID_REGEX.test(categoryId)) {
    where.categories = { some: { id: categoryId } };
  }

  const safeQuery = String(rawQuery || '').trim().slice(0, 100);
  if (!safeQuery) {
    return where;
  }

  const tokens = tokenizeQuery(safeQuery);
  if (tokens.length === 0) {
    return where;
  }

  where.AND = tokens.map((token) => {
    const variants = getTokenVariants(token);
    return {
      OR: variants.flatMap((v) => [
        { title: { contains: v, mode: 'insensitive' } },
        { shortDescription: { contains: v, mode: 'insensitive' } },
        { description: { contains: v, mode: 'insensitive' } },
        {
          categories: {
            some: {
              OR: [
                { name: { contains: v, mode: 'insensitive' } },
                { slug: { contains: v, mode: 'insensitive' } },
              ],
            },
          },
        },
      ]),
    };
  });

  return where;
}
