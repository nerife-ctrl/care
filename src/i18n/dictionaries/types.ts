import type { CareiCategorySlug } from '@/lib/careiCatalog';

export type FaqTopic =
  | 'gammes'
  | 'modulaires'
  | 'dimensions'
  | 'livraison'
  | 'garanties';

export interface CareiDictionary {
  seo: {
    homeTitle: string;
    homeDescription: string;
    contactTitle: string;
    contactDescription: string;
    faqTitle: string;
    faqDescription: string;
    quoteTitle: string;
    quoteDescription: string;
    shopTitle: string;
    shopDescription: string;
    shopCategoryDescription: string;
  };
  header: {
    announcement: string;
    nav: {
      containers: string;
      bungalows: string;
      trailers: string;
      faq: string;
      contact: string;
    };
    containerSubmenu: {
      maritime: string;
      insulated: string;
      reefer: string;
      offshore: string;
      exploreAll: string;
    };
    topBarTracking: string;
    searchPlaceholder: string;
    searchAria: string;
    accountAria: string;
    adminTitle: string;
    wishlistTitle: string;
    cartTitle: string;
    requestQuote: string;
    openMenuAria: string;
  };
  searchModal: {
    dialogAria: string;
    clearBtn: string;
    closeAria: string;
    searchingFor: string;
    quickSuggestions: string[];
    frequentSearchesLabel: string;
    directRangesLabel: string;
    quickCategories: Array<{ label: string; href: string }>;
    onQuote: string;
    viewItem: string;
    noResultsTitle: string;
    noResultsSubtitle: string;
    viewCatalog: string;
    requestQuote: string;
    viewAllResults: string;
    minCharsHint: string;
    escHint: string;
  };
  mobileSidebar: {
    closeAria: string;
    myAccount: string;
    cart: string;
    requestQuote: string;
    home: string;
    ourRanges: string;
    customerService: string;
    languageLabel: string;
    currencyLabel: string;
    categories: {
      maritime: string;
      insulated: string;
      reefer: string;
      offshore: string;
      bungalow: string;
      trailer: string;
      accessories: string;
    };
  };
  footer: {
    description: string;
    rangesHeading: string;
    servicesHeading: string;
    locationsTitle: string;
    newsletterTitle: string;
    newsletterText: string;
    newsletterPlaceholder: string;
    newsletterSubmit: string;
    newsletterSuccess: string;
    callUsText: string;
    copyright: string;
    since2021: string;
    servicesLinks: {
      requestQuote: string;
      sizeGuide: string;
      deliveryCrane: string;
      orderTracking: string;
      about: string;
      financing: string;
      faq: string;
      contact: string;
    };
    legalLinks: {
      shipping: string;
      refund: string;
      reservation: string;
      warranty: string;
      terms: string;
      privacy: string;
      cookies: string;
      legalNotice: string;
    };
    languageBarLabel: string;
    currencyBarLabel: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    conditionTabs: {
      all: string;
      neuf: string;
      oneTrip: string;
      occasion: string;
    };
    unitsAvailableSuffix: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategoriesOption: string;
    budgetLabel: string;
    allBudgetsOption: string;
    maxBudgetUnder2k: string;
    maxBudgetUnder3500: string;
    maxBudgetUnder6k: string;
    maxBudgetUnder12k: string;
    searchBtn: string;
    metrics: Array<{ value: string; label: string; isDynamicCount?: boolean }>;
  };
  trustBar: Array<{ title: string; description: string }>;
  categories: Record<
    CareiCategorySlug,
    {
      name: string;
      shortName: string;
      tagline: string;
      description: string;
    }
  >;
  categoryBento: {
    eyebrow: string;
    title: string;
    subtitle: string;
    offerSingular: string;
    offersPlural: string;
    inStockSuffix: string;
    fromPricePrefix: string;
    onQuote: string;
    discoverCta: string;
  };
  catalog: {
    eyebrow: string;
    title: string;
    allConditionsLabel: string;
    allUniversesTab: string;
    accessoriesTab: string;
    resultSingular: string;
    resultPlural: string;
    searchFilterPrefix: string;
    budgetFilterPrefix: string;
    resetFilters: string;
    inStock: string;
    conditionLabels: {
      Neuf: string;
      '1er Voyage': string;
      Occasion: string;
    };
    priceExclVat: string;
    pricingLabel: string;
    onQuote: string;
    viewDetails: string;
    quickQuote: string;
    emptyTitle: string;
    emptySubtitle: string;
    showAllBtn: string;
    loadMorePrefix: string;
    loadMoreUnitSingular: string;
    loadMoreUnitPlural: string;
    remainingSingular: string;
    remainingPlural: string;
    exploreAllBtn: string;
  };
  sizeComparator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fromPrefix: string;
    schematicLabel: string;
    dimsExt: string;
    dimsInt: string;
    surface: string;
    volume: string;
    tareMaxPayload: string;
    euroPallets: string;
    requestSizeQuoteBtn: string;
    filterStockPrefix: string;
    filterStockSuffix: string;
    specs: Record<
      '8ft' | '10ft' | '20ft' | '40hc',
      {
        label: string;
        shortLabel: string;
        subtitle: string;
        euroPallets: string;
        recommendedUses: string[];
      }
    >;
  };
  trailerSpotlight: {
    visualBadge: string;
    modelsInStockSuffix: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    highlights: Array<{ title: string; desc: string }>;
    onQuote: string;
    viewDetails: string;
    quickQuote: string;
    exploreAllTrailers: string;
  };
  delivery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{ step: string; title: string; description: string }>;
    europeEyebrow: string;
    europeTitle: string;
    europeSubtitle: string;
    checklistEyebrow: string;
    checklistTitle: string;
    checklist: string[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    ratingAria: string;
    ratingValue: string;
    verifiedClients: string;
    fallbackReviews: Array<{
      id: string;
      author: string;
      companyOrCity: string;
      rating: number;
      comment: string;
      productLabel: string;
    }>;
  };
  landingQuoteBanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaButton: string;
  };
  quoteSection: {
    breadcrumbHome: string;
    breadcrumbQuote: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    customOptionsTitle: string;
    customOptions: string[];
    advisorPhoneLabel: string;
    commercialEmailLabel: string;
    formTitle: string;
    noCommitmentBadge: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    countryLabel: string;
    countryNotePrefix: string;
    postalLabel: string;
    postalPlaceholder: string;
    postalNotePrefix: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    defaultSuccess: string;
    defaultSubject: string;
    prefillItemPrefix: string;
    prefillItemBody: string;
    prefillSizePrefix: string;
    prefillSizeBody: string;
  };
  contact: {
    badge: string;
    title: string;
    introStrong: string;
    introText: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursTitle: string;
    hours: Array<{ day: string; hours: string; open: boolean }>;
    gdprTitle: string;
    gdprTextBefore: string;
    gdprTextAfter: string;
    privacyLink: string;
    formCardTitle: string;
    formCardSubtitle: string;
    freeQuoteBadge: string;
    noteTextBefore: string;
    noteTextAfter: string;
    pillars: Array<{ eyebrow: string; value: string; subtitle: string; href?: string }>;
    form: {
      successTitle: string;
      defaultSuccess: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      subjects: string[];
      messageLabel: string;
      messagePlaceholder: string;
      privacyConsentBefore: string;
      privacyConsentLink: string;
      privacyConsentAfter: string;
      submitBtn: string;
      submittingBtn: string;
    };
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    topics: Array<{ id: 'all' | FaqTopic; label: string }>;
    items: Array<{
      id: string;
      topic: FaqTopic;
      question: string;
      answer: string;
    }>;
    noResultsTitle: string;
    noResultsSubtitle: string;
    resetBtn: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaContactBtn: string;
    ctaQuoteBtn: string;
  };
  backToTop: {
    ariaLabel: string;
    floatingQuoteLabel: string;
  };
  productSpecs: {
    sectionTitle: string;
    warrantyLabel: string;
    colorLabel: string;
    typeLabel: string;
    vehicleTypeLabel: string;
    conditionLabel: string;
    stockLabel: string;
    inStockUnits: string;
    outOfStock: string;
    onOrder: string;
    defaultColor: string;
    warrantyUsed: string;
    warrantyOneTrip: string;
    warrantyNew: string;
    warrantyTrailer: string;
    typeStandard: string;
    typeHighCube: string;
    typeOpenTop: string;
    typeOpenSide: string;
    typeDoubleDoor: string;
    typeReefer: string;
    typeInsulated: string;
    typeOffshore: string;
    typeModular: string;
    typeHorseTrailer: string;
    typeBoxTrailer: string;
    typeTipperTrailer: string;
    typeTrailer: string;
    typeAccessory: string;
  };
}
