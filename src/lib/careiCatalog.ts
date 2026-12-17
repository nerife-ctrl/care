export type CareiCondition = 'Neuf' | '1er Voyage' | 'Occasion';

export type CareiCategorySlug =
  | 'conteneurs-maritimes'
  | 'conteneurs-isoles'
  | 'conteneurs-frigorifiques'
  | 'conteneurs-offshores'
  | 'bungalows'
  | 'remorques';

export interface CareiCategoryMeta {
  slug: CareiCategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  fallbackCount: number;
  startingPrice: number;
  featured?: boolean;
}

export interface CareiCatalogItem {
  id: string;
  slug: string;
  title: string;
  categorySlug: CareiCategorySlug;
  categoryName: string;
  price: number;
  compareAtPrice?: number | null;
  condition: CareiCondition;
  year: number;
  sizeLabel: string;
  dimensions: string;
  specs: [string, string, string];
  image: string;
  description: string;
  inStock: boolean;
  isLiveProduct?: boolean;
  brand?: string;
}

export interface CareiSizeSpec {
  id: '8ft' | '10ft' | '20ft' | '40hc';
  label: string;
  shortLabel: string;
  subtitle: string;
  extDimensions: string;
  intDimensions: string;
  surfaceM2: string;
  volumeM3: string;
  tareWeight: string;
  maxPayload: string;
  euroPallets: string;
  startingPrice: number;
  recommendedUses: string[];
  widthRatio: number;
  heightRatio: number;
  filterSizeKeyword: string;
}

export interface CareiReviewItem {
  id: string;
  author: string;
  companyOrCity: string;
  rating: number;
  comment: string;
  productLabel: string;
}

export const CAREI_CATEGORIES: CareiCategoryMeta[] = [
  {
    slug: 'conteneurs-maritimes',
    name: 'Conteneurs Maritimes',
    shortName: 'Maritimes',
    tagline: 'Norme ISO & CSC • 8 à 40 pieds High Cube',
    description:
      'Conteneurs Dry neufs, 1er voyage et occasion contrôlée pour le stockage sécurisé, l’export ou l’atelier.',
    image: '/images/carei/cat-maritime.png',
    fallbackCount: 62,
    startingPrice: 1200,
    featured: true,
  },
  {
    slug: 'remorques',
    name: 'Remorques & Vans',
    shortName: 'Remorques & Vans',
    tagline: 'Cheval Liberté & Debon • Pullman 2',
    description:
      'Vans chevaux, fourgons aérodynamiques et remorques bennes hydrauliques avec suspension Pullman 2.',
    image: '/images/carei/cat-remorque.png',
    fallbackCount: 14,
    startingPrice: 2100,
    featured: true,
  },
  {
    slug: 'conteneurs-isoles',
    name: 'Conteneurs Isolés',
    shortName: 'Isolés',
    tagline: 'Isolation thermique & pack électricité',
    description:
      'Panneaux sandwich isolants, revêtement bois et tableau électrique pré-câblé pour atelier ou stockage sensible.',
    image: '/images/carei/cat-isole.png',
    fallbackCount: 5,
    startingPrice: 1400,
  },
  {
    slug: 'conteneurs-frigorifiques',
    name: 'Conteneurs Frigorifiques',
    shortName: 'Frigorifiques',
    tagline: 'Reefer -25°C à +25°C • Agro & Pharma',
    description:
      'Groupes Carrier / Thermo King révisés avec certificat PTI, intérieur inox alimentaire et régulation précise.',
    image: '/images/carei/cat-frigo.png',
    fallbackCount: 8,
    startingPrice: 2000,
  },
  {
    slug: 'conteneurs-offshores',
    name: 'Conteneurs Offshores',
    shortName: 'Offshores',
    tagline: 'Certifiés DNV 2.7-1 & EN 12079',
    description:
      'Structures renforcées haute résistance avec élingues certifiées pour chantiers maritimes, portuaires et industriels.',
    image: '/images/carei/cat-offshore.png',
    fallbackCount: 4,
    startingPrice: 1500,
  },
  {
    slug: 'bungalows',
    name: 'Bungalows & Modulaires',
    shortName: 'Bungalows',
    tagline: 'Bureaux de chantier, studios & bases vie',
    description:
      'Modules habitables clé en main isolés RE2020 avec vitrages double vitrage, éclairage LED et chauffage.',
    image: '/images/carei/cat-bungalow.png',
    fallbackCount: 13,
    startingPrice: 1600,
  },
];

export const CAREI_SHOWCASE_LISTINGS: CareiCatalogItem[] = [
  {
    id: 'carei-mar-40hc-anthracite',
    slug: 'conteneur-40-pieds-high-cube-one-trip-anthracite',
    title: 'Conteneur 40 pieds High Cube One Trip Gris Anthracite',
    categorySlug: 'conteneurs-maritimes',
    categoryName: 'Conteneurs Maritimes',
    price: 2700,
    condition: '1er Voyage',
    year: 2025,
    sizeLabel: '40 pieds HC',
    dimensions: '12,19 × 2,44 × 2,89 m',
    specs: ['40 pieds HC', '1er Voyage', 'RAL 7016 Anthracite'],
    image: '/images/carei/cat-maritime.png',
    description:
      'Conteneur maritime 40 pieds High Cube quasi neuf (1er voyage), peinture RAL 7016 gris anthracite, plancher bambou traité 28 mm et boîtier lock-box anti-effraction.',
    inStock: true,
    brand: 'CAREI ISO',
  },
  {
    id: 'carei-mar-20-standard',
    slug: 'conteneur-maritime-20-pieds-occasion-etanche',
    title: 'Conteneur Maritime 20 pieds Standard Contrôlé CSC',
    categorySlug: 'conteneurs-maritimes',
    categoryName: 'Conteneurs Maritimes',
    price: 1350,
    condition: 'Occasion',
    year: 2019,
    sizeLabel: '20 pieds',
    dimensions: '6,06 × 2,44 × 2,59 m',
    specs: ['20 pieds Std', 'Étanche CSC', '13,8 m² utiles'],
    image: '/images/carei/cat-maritime.png',
    description:
      'Conteneur maritime 20 pieds d’occasion révisé en atelier : étanchéité eau/air garantie, joints vérifiés et fermeture 4 crémones fonctionnelle.',
    inStock: true,
    brand: 'CAREI ISO',
  },
  {
    id: 'carei-iso-20-elec',
    slug: 'conteneur-20-pieds-one-trip-isole-installation-electrique',
    title: 'Conteneur 20 pieds One Trip Isolé + Pack Électrique',
    categorySlug: 'conteneurs-isoles',
    categoryName: 'Conteneurs Isolés',
    price: 1900,
    condition: '1er Voyage',
    year: 2024,
    sizeLabel: '20 pieds',
    dimensions: '6,06 × 2,44 × 2,59 m',
    specs: ['20 pieds Isolé', 'Panneaux 60 mm', 'Éclairage & prises'],
    image: '/images/carei/cat-isole.png',
    description:
      'Conteneur 20 pieds isolé avec doublage bois OSB/contreplaqué, isolation haute densité anti-condensation et installation électrique 230V complète.',
    inStock: true,
    brand: 'CAREI Atelier',
  },
  {
    id: 'carei-iso-40-neuf',
    slug: 'conteneur-40-pieds-isole-neuf',
    title: 'Conteneur 40 pieds Isolé Neuf Haute Performance',
    categorySlug: 'conteneurs-isoles',
    categoryName: 'Conteneurs Isolés',
    price: 5000,
    condition: 'Neuf',
    year: 2025,
    sizeLabel: '40 pieds',
    dimensions: '12,19 × 2,44 × 2,59 m',
    specs: ['40 pieds Isolé', 'Neuf 2025', '28 m² tempérés'],
    image: '/images/carei/cat-isole.png',
    description:
      'Grand volume 40 pieds neuf isolé pour stockage d’archives, matériel sensible à l’humidité ou atelier professionnel clé en main.',
    inStock: true,
    brand: 'CAREI Atelier',
  },
  {
    id: 'carei-fri-20-reefer',
    slug: 'conteneur-frigorifique-20-pieds-standard-2023',
    title: 'Conteneur Frigorifique 20 pieds Standard Reefer',
    categorySlug: 'conteneurs-frigorifiques',
    categoryName: 'Conteneurs Frigorifiques',
    price: 5900,
    condition: 'Occasion',
    year: 2023,
    sizeLabel: '20 pieds',
    dimensions: '6,06 × 2,44 × 2,59 m',
    specs: ['-25°C / +25°C', 'Inox alimentaire', 'Certificat PTI'],
    image: '/images/carei/cat-frigo.png',
    description:
      'Conteneur frigorifique 20 pieds avec groupe froid révisé, plancher aluminium en T, parois inox alimentaires et contrôle PTI validé avant départ.',
    inStock: true,
    brand: 'Carrier / Thermo King',
  },
  {
    id: 'carei-fri-40hc-reefer',
    slug: 'conteneur-frigorifique-40-pieds-high-cube-neuf',
    title: 'Conteneur Frigorifique 40 pieds High Cube Neuf',
    categorySlug: 'conteneurs-frigorifiques',
    categoryName: 'Conteneurs Frigorifiques',
    price: 15800,
    condition: 'Neuf',
    year: 2025,
    sizeLabel: '40 pieds HC',
    dimensions: '12,19 × 2,44 × 2,89 m',
    specs: ['40 pieds HC', 'Neuf 2025', 'Alarme homme enfermé'],
    image: '/images/carei/cat-frigo.png',
    description:
      'Chambre froide mobile grande capacité 40 pieds High Cube neuve, équipée d’ouverture intérieure de sécurité, éclairage LED étanche et régulation digitale.',
    inStock: true,
    brand: 'Thermo King',
  },
  {
    id: 'carei-off-20-dnv',
    slug: 'conteneur-offshore-20-pieds-standard-dnv',
    title: 'Conteneur Offshore 20 pieds Standard Certifié DNV',
    categorySlug: 'conteneurs-offshores',
    categoryName: 'Conteneurs Offshores',
    price: 2500,
    condition: 'Occasion',
    year: 2024,
    sizeLabel: '20 pieds',
    dimensions: '6,06 × 2,44 × 2,59 m',
    specs: ['Norme DNV 2.7-1', 'Élingues incluses', 'Acier renforcé'],
    image: '/images/carei/cat-offshore.png',
    description:
      'Conteneur offshore 20 pieds conçu pour les opérations maritimes et chantiers lourds, livré avec certificat de levage et jeu d’élingues homologuées.',
    inStock: true,
    brand: 'CAREI Offshore',
  },
  {
    id: 'carei-off-10-dnv',
    slug: 'conteneur-offshore-10-pieds-standard-dnv',
    title: 'Conteneur Offshore 10 pieds Compact Certifié DNV',
    categorySlug: 'conteneurs-offshores',
    categoryName: 'Conteneurs Offshores',
    price: 2500,
    condition: '1er Voyage',
    year: 2024,
    sizeLabel: '10 pieds',
    dimensions: '2,99 × 2,44 × 2,59 m',
    specs: ['10 pieds DNV', 'Châssis lourd', 'Passages fourches'],
    image: '/images/carei/cat-offshore.png',
    description:
      'Format compact 10 pieds certifié DNV 2.7-1 pour le levage fréquent sur plateformes, ports et chantiers exigeants.',
    inStock: true,
    brand: 'CAREI Offshore',
  },
  {
    id: 'carei-bun-bureau-20',
    slug: 'bungalow-modulaire-bureau-20-pieds-bois-anthracite',
    title: 'Bungalow Modulaire 20 pieds Bureau & Bardage Bois',
    categorySlug: 'bungalows',
    categoryName: 'Bungalows & Modulaires',
    price: 2500,
    condition: 'Neuf',
    year: 2025,
    sizeLabel: '20 pieds',
    dimensions: '6,00 × 2,44 × 2,65 m',
    specs: ['14,5 m² isolés', 'Baie vitrée alu', 'Prêt à raccorder'],
    image: '/images/carei/cat-bungalow.png',
    description:
      'Module architectural isolé finition anthracite & bardage bois, équipé de baies vitrées double vitrage, tableau électrique et convecteur basse consommation.',
    inStock: true,
    brand: 'CAREI Modulaire',
  },
  {
    id: 'carei-bun-base-vie',
    slug: 'conteneur-modulaire-heinz-44m-occasion',
    title: 'Bungalow Base Vie 15 m² Équipé Chantier',
    categorySlug: 'bungalows',
    categoryName: 'Bungalows & Modulaires',
    price: 1600,
    condition: 'Occasion',
    year: 2022,
    sizeLabel: '20 pieds',
    dimensions: '6,05 × 2,44 × 2,59 m',
    specs: ['2 fenêtres PVC', 'Porte sécurisée', 'Prêt à poser'],
    image: '/images/carei/cat-bungalow.png',
    description:
      'Bungalow de chantier révisé, propre et immédiatement disponible pour bureau temporaire, vestiaire ou accueil client.',
    inStock: true,
    brand: 'CAREI Modulaire',
  },
  {
    id: 'carei-rem-debon-c500',
    slug: 'remorque-cheval-liberte-debon-c500',
    title: 'Remorque Fourgon Cheval Liberté Debon C500',
    categorySlug: 'remorques',
    categoryName: 'Remorques & Vans',
    price: 2100,
    condition: 'Occasion',
    year: 2017,
    sizeLabel: 'Double essieu',
    dimensions: '3,20 × 1,67 × 2,00 m',
    specs: ['Suspension Pullman 2', 'Pont / Porte AR', 'Plancher alu'],
    image: '/images/carei/cat-remorque.png',
    description:
      'Remorque fourgon double essieu Debon C500 révisée : châssis galvanisé, suspension Pullman 2 confortable et porte arrière pont/battante.',
    inStock: true,
    brand: 'Debon / Cheval Liberté',
  },
  {
    id: 'carei-rem-touring-neuf',
    slug: 'van-chevaux-neuf-cheval-liberte-touring',
    title: 'Van Chevaux Neuf Cheval Liberté Touring Country',
    categorySlug: 'remorques',
    categoryName: 'Remorques & Vans',
    price: 9300,
    condition: 'Neuf',
    year: 2025,
    sizeLabel: '2 places',
    dimensions: '3,30 × 1,67 × 2,30 m',
    specs: ['Neuf 2025', '2 chevaux', 'Sellerie intégrée'],
    image: '/images/carei/cat-remorque.png',
    description:
      'Van 2 places neuf Cheval Liberté Touring Country avec plancher aluminium garanti, suspension Pullman 2 et grande sellerie frontale.',
    inStock: true,
    brand: 'Cheval Liberté',
  },
  {
    id: 'carei-rem-benne-pw24',
    slug: 'remorque-benne-debon-pw-2-4-tribenne',
    title: 'Remorque Benne Hydraulique Debon PW 2.4',
    categorySlug: 'remorques',
    categoryName: 'Remorques & Vans',
    price: 4060,
    condition: 'Neuf',
    year: 2024,
    sizeLabel: 'PTAC 2 600 kg',
    dimensions: '3,00 × 1,80 × 0,35 m',
    specs: ['Benne électrique', 'PTAC 2 600 kg', 'Ridelles alu'],
    image: '/images/carei/cat-remorque.png',
    description:
      'Remorque benne professionnelle Debon PW 2.4 avec pompe électro-hydraulique, batterie intégrée, porte-échelle et rampes sous châssis.',
    inStock: true,
    brand: 'Debon',
  },
];

export const CAREI_SIZE_SPECS: CareiSizeSpec[] = [
  {
    id: '8ft',
    label: '8 pieds Compact',
    shortLabel: '8 pieds',
    subtitle: 'Idéal accès étroits & petits chantiers',
    extDimensions: '2,44 × 2,20 × 2,26 m',
    intDimensions: '2,28 × 2,11 × 2,05 m',
    surfaceM2: '4,8 m²',
    volumeM3: '9,9 m³',
    tareWeight: '950 kg',
    maxPayload: '9 050 kg',
    euroPallets: '4 palettes Europe',
    startingPrice: 1200,
    recommendedUses: ['Stockage outillage chantier', 'Jardin & moto', 'Zones urbaines étroites'],
    widthRatio: 38,
    heightRatio: 52,
    filterSizeKeyword: '8 pieds',
  },
  {
    id: '10ft',
    label: '10 pieds Polyvalent',
    shortLabel: '10 pieds',
    subtitle: 'Format garage ou local technique compact',
    extDimensions: '2,99 × 2,44 × 2,59 m',
    intDimensions: '2,83 × 2,35 × 2,39 m',
    surfaceM2: '6,7 m²',
    volumeM3: '15,9 m³',
    tareWeight: '1 300 kg',
    maxPayload: '8 860 kg',
    euroPallets: '5 palettes Europe',
    startingPrice: 1300,
    recommendedUses: ['Stockage matériel Pro', 'Local groupe / pompe', 'Atelier compact'],
    widthRatio: 48,
    heightRatio: 58,
    filterSizeKeyword: '10 pieds',
  },
  {
    id: '20ft',
    label: '20 pieds Standard',
    shortLabel: '20 pieds',
    subtitle: 'La référence la plus demandée en France',
    extDimensions: '6,06 × 2,44 × 2,59 m',
    intDimensions: '5,90 × 2,35 × 2,39 m',
    surfaceM2: '13,8 m²',
    volumeM3: '33,1 m³',
    tareWeight: '2 250 kg',
    maxPayload: '28 230 kg',
    euroPallets: '11 palettes Europe',
    startingPrice: 1350,
    recommendedUses: ['Entrepôt BTP / artisan', 'Déménagement & garde-meuble', 'Studio ou bureau 14 m²'],
    widthRatio: 72,
    heightRatio: 58,
    filterSizeKeyword: '20 pieds',
  },
  {
    id: '40hc',
    label: '40 pieds High Cube',
    shortLabel: '40 pieds HC',
    subtitle: 'Volume maximal (+30 cm de hauteur utile)',
    extDimensions: '12,19 × 2,44 × 2,89 m',
    intDimensions: '12,03 × 2,35 × 2,69 m',
    surfaceM2: '28,3 m²',
    volumeM3: '76,2 m³',
    tareWeight: '3 900 kg',
    maxPayload: '26 580 kg',
    euroPallets: '25 palettes Europe',
    startingPrice: 2700,
    recommendedUses: ['Logistique grand volume', 'Stockage palette haute', 'Aménagement modulaire XXL'],
    widthRatio: 100,
    heightRatio: 68,
    filterSizeKeyword: '40 pieds',
  },
];

export const CAREI_DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Sélection & devis sous 24h',
    description:
      'Choisissez votre unité en stock ou demandez un chiffrage précis incluant transport et options (isolation, électricité, peinture RAL).',
  },
  {
    step: '02',
    title: 'Contrôle étanchéité & CSC',
    description:
      'Chaque conteneur passe un contrôle rigoureux : joints de portes, plancher, structure acier et groupe froid pour les modèles reefer.',
  },
  {
    step: '03',
    title: 'Validation & financement',
    description:
      'Règlement sécurisé par virement, carte ou solution de financement pro adaptée aux entreprises et collectivités.',
  },
  {
    step: '04',
    title: 'Livraison & pose camion-grue',
    description:
      'Expédition en 5 à 10 jours ouvrés partout en France et déchargement précis à la grue directement sur votre terrain ou chantier.',
  },
];

export const CAREI_FALLBACK_REVIEWS: CareiReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Marc-Antoine Lefèvre',
    companyOrCity: 'Entreprise BTP • Montpellier (34)',
    rating: 5,
    comment:
      'Deux conteneurs 20 pieds One Trip livrés et posés au centimètre près sur notre base vie grâce au camion-grue. État impeccable et suivi très réactif.',
    productLabel: 'Conteneur Maritime 20 pieds One Trip',
  },
  {
    id: 'rev-2',
    author: 'Claire & Julien Moreau',
    companyOrCity: 'Écurie des Garrigues • Nîmes (30)',
    rating: 5,
    comment:
      'Achat d’un van Cheval Liberté Touring neuf. Conseils honnêtes sur le PTAC, préparation rapide et mise à disposition sans mauvaise surprise.',
    productLabel: 'Van Cheval Liberté Touring',
  },
  {
    id: 'rev-3',
    author: 'Sébastien Rocher',
    companyOrCity: 'Logistique Agroalimentaire • Lyon (69)',
    rating: 5,
    comment:
      'Notre reefer 20 pieds tient les -20°C sans aucun souci même en plein mois d’août. Certificat PTI fourni et technicien disponible par téléphone.',
    productLabel: 'Conteneur Frigorifique 20 pieds',
  },
  {
    id: 'rev-4',
    author: 'Hélène Vidal',
    companyOrCity: 'Architecte Paysagiste • Aix-en-Provence (13)',
    rating: 5,
    comment:
      'Bungalow bureau 20 pieds bardage bois installé en une matinée. Isolation très propre et finition bien supérieure aux modulaires classiques.',
    productLabel: 'Bungalow Modulaire Bureau',
  },
];

export function mapCategorySlugFromName(nameOrSlug: string): CareiCategorySlug {
  const s = nameOrSlug.toLowerCase();
  if (s.includes('remorque') || s.includes('van') || s.includes('debon') || s.includes('cheval')) {
    return 'remorques';
  }
  if (s.includes('isol')) {
    return 'conteneurs-isoles';
  }
  if (s.includes('frigo') || s.includes('reefer')) {
    return 'conteneurs-frigorifiques';
  }
  if (s.includes('offshore') || s.includes('dnv')) {
    return 'conteneurs-offshores';
  }
  if (s.includes('bungalow') || s.includes('modulaire') || s.includes('bureau')) {
    return 'bungalows';
  }
  return 'conteneurs-maritimes';
}

export function getCategoryFallbackImage(slug: CareiCategorySlug): string {
  const found = CAREI_CATEGORIES.find((c) => c.slug === slug);
  return found ? found.image : '/images/carei/cat-maritime.png';
}

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}
