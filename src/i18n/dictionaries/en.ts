import type { CareiDictionary } from './types';

const en: CareiDictionary = {
  seo: {
    homeTitle: 'CAREI CONTAINERS | Shipping Containers, Modular Cabins & Trailers Across Europe',
    homeDescription:
      'Sale of ISO & CSC shipping containers, insulated, refrigerated, offshore DNV containers, modular cabins and Cheval Liberté, Debon & Böckmann trailers. Permanent stock since 2021, crane truck delivery.',
    contactTitle: 'Contact & Quote | CAREI CONTAINERS',
    contactDescription:
      'Contact CAREI CONTAINERS at 20 Rue Lamartine, 06000 Nice, France, by phone at +33 7 54 01 40 68 or email at contact@careicontainers.com for containers, modular cabins and trailers.',
    faqTitle: 'Frequently Asked Questions (FAQ) | CAREI CONTAINERS',
    faqDescription:
      'Find answers from CAREI CONTAINERS about One Trip, new and used shipping containers, reefers, modular bungalows, tiny homes, dimensions (8ft to 40ft), crane delivery, payment and warranties.',
    quoteTitle: 'Request a Free Quote | CAREI CONTAINERS',
    quoteDescription:
      'Receive a tailored quote within 24 hours for shipping containers, insulated or reefer units, modular cabins or trailers with crane truck delivery across France and Europe.',
    shopTitle: 'Catalog',
    shopDescription:
      'Explore our full catalog of shipping, refrigerated and insulated containers, modular cabins and horse trailers.',
    shopCategoryDescription: 'Order {category} at the best price from CAREI CONTAINERS.',
  },
  header: {
    announcement: 'Crane truck delivery & offloading across France & Europe • Quote within 24h',
    nav: {
      containers: 'Containers',
      bungalows: 'Modular Cabins',
      trailers: 'Trailers & Horseboxes',
      faq: 'FAQ',
      contact: 'Contact',
    },
    containerSubmenu: {
      maritime: 'Shipping Containers',
      insulated: 'Insulated Containers',
      reefer: 'Refrigerated Containers',
      offshore: 'Offshore Containers',
      exploreAll: 'Explore full catalog',
    },
    topBarTracking: 'Order Tracking',
    searchPlaceholder: "Search for a 20ft container, cabin, trailer...",
    searchAria: 'Search catalog',
    accountAria: 'My account',
    adminTitle: 'Admin Dashboard',
    wishlistTitle: 'Wishlist',
    cartTitle: 'Cart',
    requestQuote: 'Request a quote',
    openMenuAria: 'Open menu',
  },
  searchModal: {
    dialogAria: 'Catalog search',
    clearBtn: 'Clear',
    closeAria: 'Close search window',
    searchingFor: 'Searching products for',
    quickSuggestions: [
      '20ft container',
      'High Cube',
      'Reefer container',
      'Modular cabin',
      'Debon trailer',
      'Cheval Liberté horsebox',
    ],
    frequentSearchesLabel: 'Popular searches',
    directRangesLabel: 'Direct category access',
    quickCategories: [
      { label: 'Shipping Containers', href: '/shop?category=conteneur-maritime' },
      { label: 'Modular Cabins', href: '/shop?category=bungalow' },
      { label: 'Trailers & Horseboxes', href: '/shop?category=remorque-cheval' },
    ],
    onQuote: 'On quote',
    viewItem: 'View',
    noResultsTitle: 'No products found for',
    noResultsSubtitle: 'Browse our full catalog or ask our team for a custom stock search.',
    viewCatalog: 'Explore full catalog',
    requestQuote: 'Request a quote',
    viewAllResults: 'View all results for',
    minCharsHint: 'Type at least 2 characters for live search',
    escHint: 'Press Esc to close',
  },
  mobileSidebar: {
    closeAria: 'Close menu',
    myAccount: 'My Account',
    cart: 'Cart',
    requestQuote: 'Request a quote',
    home: 'Home',
    ourRanges: 'Our Ranges',
    customerService: 'Customer Service',
    languageLabel: 'Language',
    currencyLabel: 'Currency',
    categories: {
      maritime: 'Shipping Containers',
      insulated: 'Insulated Containers',
      reefer: 'Refrigerated Containers',
      offshore: 'Offshore Containers',
      bungalow: 'Modular Cabins',
      trailer: 'Trailers & Horseboxes',
      accessories: 'Accessories & Locks',
    },
  },
  footer: {
    description:
      'Specialist since 2021 in shipping, insulated, refrigerated and offshore DNV containers, modular office cabins, tiny homes and Cheval Liberté, Debon & Böckmann trailers.',
    rangesHeading: 'Our Ranges',
    servicesHeading: 'Services & Info',
    locationsTitle: 'HQ & Depot',
    newsletterTitle: 'NEWSLETTER & NEW STOCK',
    newsletterText:
      'Receive our weekly updates on available containers, modular cabins and trailers in stock.',
    newsletterPlaceholder: 'Your email address',
    newsletterSubmit: 'Subscribe',
    newsletterSuccess: 'Subscribed! Please check your inbox to confirm.',
    callUsText: 'Dedicated advisor',
    copyright: '© 2026 CAREI CONTAINERS. All rights reserved.',
    since2021: 'CAREI CONTAINERS — Nice, France • Since 2021',
    servicesLinks: {
      requestQuote: 'Request a quote',
      sizeGuide: 'Size guide',
      deliveryCrane: 'Crane Delivery',
      orderTracking: 'Order tracking',
      about: 'About us',
      financing: 'Financing',
      faq: 'FAQ',
      contact: 'Contact',
    },
    legalLinks: {
      shipping: 'Shipping',
      refund: 'Refunds',
      reservation: 'Reservation',
      warranty: 'Warranty',
      terms: 'Terms of Sale',
      privacy: 'Privacy Policy',
      cookies: 'Cookies',
      legalNotice: 'Legal Notice',
    },
    languageBarLabel: 'Language:',
    currencyBarLabel: 'Currency:',
  },
  hero: {
    eyebrow: 'PERMANENT STOCK IN FRANCE • SINCE 2021',
    titleStart: 'Your containers, cabins & trailers ',
    titleAccent: 'delivered ready to use.',
    subtitle:
      'ISO & CSC shipping containers, insulated, refrigerated, offshore DNV units, modular cabins and Cheval Liberté / Debon trailers. Crane truck delivery across France and Europe for businesses and private buyers.',
    conditionTabs: {
      all: 'All',
      neuf: 'New',
      oneTrip: 'One Trip',
      occasion: 'Used',
    },
    unitsAvailableSuffix: 'inspected units ready in stock',
    searchLabel: 'What are you looking for?',
    searchPlaceholder: 'e.g. 20ft, High Cube, reefer, Debon...',
    categoryLabel: 'Category',
    allCategoriesOption: 'All categories',
    budgetLabel: 'Maximum budget',
    allBudgetsOption: 'Any budget',
    maxBudgetUnder2k: 'Up to €2,000',
    maxBudgetUnder3500: 'Up to €3,500',
    maxBudgetUnder6k: 'Up to €6,000',
    maxBudgetUnder12k: 'Up to €12,000',
    searchBtn: 'Search',
    metrics: [
      { value: '150+', label: 'Inspected units in stock', isDynamicCount: true },
      { value: '5 to 10 d', label: 'Delivery France & Europe' },
      { value: 'ISO & CSC', label: 'Certified structural & watertight quality' },
      { value: 'Since 2021', label: 'Nice HQ • Business & Private' },
    ],
  },
  trustBar: [
    {
      title: 'ISO, CSC & DNV Certified',
      description: 'Full watertightness, flooring and structural check before dispatch.',
    },
    {
      title: 'Crane Truck Delivery & Placement',
      description: 'Direct positioning on your site or property across France and Europe.',
    },
    {
      title: 'Secure Payment & Financing',
      description: 'Bank transfer, card or tailored financing for companies and individuals.',
    },
    {
      title: 'Detailed Quote Within 24h',
      description: 'A technical advisor in Nice guides your project from selection to offloading.',
    },
  ],
  categories: {
    'conteneurs-maritimes': {
      name: 'Shipping Containers',
      shortName: 'Shipping',
      tagline: 'ISO & CSC Standard • 8ft to 40ft High Cube',
      description:
        'New, One Trip and inspected used Dry containers for secure storage, export or workshop use.',
    },
    remorques: {
      name: 'Trailers & Horseboxes',
      shortName: 'Trailers',
      tagline: 'Cheval Liberté, Debon & Böckmann',
      description:
        'Horse trailers, aerodynamic box vans and hydraulic tipper trailers with Pullman 2 or WCF suspension.',
    },
    'conteneurs-isoles': {
      name: 'Insulated Containers',
      shortName: 'Insulated',
      tagline: 'Thermal insulation & electrical pack',
      description:
        'Insulated sandwich panels, wood lining and pre-wired 230V electrical panel for workshops or sensitive goods.',
    },
    'conteneurs-frigorifiques': {
      name: 'Refrigerated Containers',
      shortName: 'Reefers',
      tagline: 'Reefer -25°C to +25°C • Food & Pharma',
      description:
        'Serviced Carrier / Thermo King units with PTI certificate, food-grade stainless interior and precise control.',
    },
    'conteneurs-offshores': {
      name: 'Offshore Containers',
      shortName: 'Offshore',
      tagline: 'DNV 2.7-1 & EN 12079 Certified',
      description:
        'Heavy-duty reinforced frames with certified lifting slings for maritime, port and offshore industrial sites.',
    },
    bungalows: {
      name: 'Modular Cabins & Bungalows',
      shortName: 'Cabins',
      tagline: 'Site offices, studios & living modules',
      description:
        'Turnkey insulated habitable modules with double-glazed windows, LED lighting and electric heating.',
    },
    accessoires: {
      name: 'Accessories & Security',
      shortName: 'Accessories',
      tagline: 'High-security padlocks & lockboxes',
      description: 'Heavy-duty container padlocks, lockboxes and hardware to secure your cargo.',
    },
  },
  categoryBento: {
    eyebrow: 'Our 6 product universes',
    title: 'Solutions tailored to every project',
    subtitle:
      'Industrial storage, cold chain, modular site cabins or equestrian transport: explore our real live inventory.',
    offerSingular: 'unit',
    offersPlural: 'units',
    inStockSuffix: 'in stock',
    fromPricePrefix: 'Starting at',
    onQuote: 'On quote',
    discoverCta: 'Explore',
  },
  catalog: {
    eyebrow: 'Ready-to-ship inventory',
    title: 'Immediately available catalog',
    allConditionsLabel: 'All conditions',
    allUniversesTab: 'View all',
    accessoriesTab: 'Accessories & Locks',
    resultSingular: 'result',
    resultPlural: 'results',
    searchFilterPrefix: 'Search:',
    budgetFilterPrefix: 'Budget ≤',
    resetFilters: 'Reset filters',
    inStock: 'In stock',
    conditionLabels: {
      Neuf: 'New',
      '1er Voyage': 'One Trip',
      Occasion: 'Used',
    },
    priceExclVat: 'Excl. VAT ex-depot',
    pricingLabel: 'Pricing',
    onQuote: 'On quote',
    viewDetails: 'View details',
    quickQuote: 'Quick quote',
    emptyTitle: 'No unit matches these exact filters.',
    emptySubtitle: 'Reset the filters or contact our Nice team to check upcoming depot arrivals.',
    showAllBtn: 'Show full catalog',
    loadMorePrefix: 'Show',
    loadMoreUnitSingular: 'more unit',
    loadMoreUnitPlural: 'more units',
    remainingSingular: 'remaining',
    remainingPlural: 'remaining',
    exploreAllBtn: 'Explore full catalog',
  },
  sizeComparator: {
    eyebrow: 'Dimension comparison guide',
    title: 'Which container size should you choose?',
    subtitle:
      'Compare ISO dimensions, floor area, internal volume and Euro pallet capacity at a glance.',
    fromPrefix: 'From',
    schematicLabel: 'ISO proportional schematic',
    dimsExt: 'External dims',
    dimsInt: 'Internal dims',
    surface: 'Floor area',
    volume: 'Usable volume',
    tareMaxPayload: 'Tare / Max payload',
    euroPallets: 'Pallet capacity',
    requestSizeQuoteBtn: 'Request a quote for this size',
    filterStockPrefix: 'See available',
    filterStockSuffix: 'units',
    specs: {
      '8ft': {
        label: '8ft Compact',
        shortLabel: '8ft',
        subtitle: 'Ideal for narrow access & small job sites',
        euroPallets: '4 Euro pallets',
        recommendedUses: ['Job-site tool storage', 'Garden & motorbike', 'Tight urban access'],
      },
      '10ft': {
        label: '10ft Versatile',
        shortLabel: '10ft',
        subtitle: 'Compact garage or technical room footprint',
        euroPallets: '5 Euro pallets',
        recommendedUses: ['Trade equipment storage', 'Generator / pump room', 'Compact workshop'],
      },
      '20ft': {
        label: '20ft Standard',
        shortLabel: '20ft',
        subtitle: 'Europe’s most popular standard container',
        euroPallets: '11 Euro pallets',
        recommendedUses: ['Construction depot', 'Moving & self-storage', '14 m² studio or office'],
      },
      '40hc': {
        label: '40ft High Cube',
        shortLabel: '40ft HC',
        subtitle: 'Maximum volume (+30 cm extra height)',
        euroPallets: '25 Euro pallets',
        recommendedUses: ['High-volume logistics', 'Tall pallet racking', 'XXL modular build'],
      },
    },
  },
  trailerSpotlight: {
    visualBadge: 'Transport & Equestrian Hub',
    modelsInStockSuffix: 'models in stock',
    eyebrow: 'Trailers & Horseboxes',
    title: 'Horseboxes, box vans & heavy-duty tipper trailers',
    subtitle:
      'Alongside our shipping containers, CAREI offers a curated range of aerodynamic Debon box trailers, hydraulic tippers and new or serviced Cheval Liberté & Böckmann horse trailers.',
    highlights: [
      {
        title: 'Pullman 2 & WCF Suspension',
        desc: 'Superior road holding, shock absorption and comfort even over long motorway journeys.',
      },
      {
        title: 'Warranted Aluminium Floor',
        desc: 'Hot-dip galvanized chassis and rot-proof aluminium flooring built for decades of use.',
      },
      {
        title: 'Manufacturer Warranty & Registration Docs',
        desc: 'New and inspected used models delivered road-ready with full European COC documentation.',
      },
    ],
    onQuote: 'On quote',
    viewDetails: 'View details',
    quickQuote: 'Quote',
    exploreAllTrailers: 'Browse all trailers & horseboxes',
  },
  delivery: {
    eyebrow: 'Logistics & site placement',
    title: 'From order to precise placement on your land',
    subtitle:
      'We handle road haulage, hydraulic crane offloading and technical inspection prior to dispatch.',
    steps: [
      {
        step: '01',
        title: 'Selection & 24h Quote',
        description:
          'Choose a unit from live stock or request custom workshop options (insulation, 230V electrics, RAL paint).',
      },
      {
        step: '02',
        title: 'Watertightness & CSC Check',
        description:
          'Every container passes a thorough inspection: door seals, marine floor, steel frame and PTI check on reefers.',
      },
      {
        step: '03',
        title: 'Confirmation & Financing',
        description:
          'Secure settlement via SEPA bank transfer, card or flexible business and private financing solutions.',
      },
      {
        step: '04',
        title: 'Crane Truck Delivery & Placement',
        description:
          'Dispatched within 5 to 10 business days across France and 10 European countries, craned directly onto your concrete pads or level ground.',
      },
    ],
    europeEyebrow: 'European delivery network',
    europeTitle: 'Direct delivery across France and 10 European countries',
    europeSubtitle:
      'Through our specialized haulage network, we deliver and offload by crane truck in the following countries:',
    checklistEyebrow: 'Prepare your delivery',
    checklistTitle: '3 simple checks before the crane truck arrives',
    checklist: [
      'Clear HGV access (min. 3 m width, 4.20 m overhead clearance)',
      'Firm, level base (asphalt, concrete slab, compacted gravel or 4 corner pads)',
      'Centimetre-accurate lateral crane reach up to 6 m from the truck',
    ],
  },
  testimonials: {
    eyebrow: 'Verified customer feedback',
    title: 'Trusted on job sites and businesses across Europe',
    ratingAria: 'Rated 4.9 out of 5',
    ratingValue: '4.9 / 5',
    verifiedClients: 'Business & Private Clients',
    fallbackReviews: [
      {
        id: 'rev-1',
        author: 'Marc-Antoine Lefèvre',
        companyOrCity: 'Construction Firm • Montpellier (34)',
        rating: 5,
        comment:
          'Two 20ft One Trip containers delivered and craned precisely into place on our site compound. Spotless condition and responsive team.',
        productLabel: '20ft One Trip Shipping Container',
      },
      {
        id: 'rev-2',
        author: 'Claire & Julien Moreau',
        companyOrCity: 'Equestrian Stables • Nice (06)',
        rating: 5,
        comment:
          'Purchased a brand-new Cheval Liberté Touring horse trailer. Honest advice on towing weight, fast prep and smooth handover.',
        productLabel: 'Cheval Liberté Touring Horsebox',
      },
      {
        id: 'rev-3',
        author: 'Sébastien Rocher',
        companyOrCity: 'Food Logistics • Lyon (69)',
        rating: 5,
        comment:
          'Our 20ft reefer holds -20°C effortlessly even in peak August heat. PTI certificate included and helpful phone support.',
        productLabel: '20ft Refrigerated Container',
      },
      {
        id: 'rev-4',
        author: 'Hélène Vidal',
        companyOrCity: 'Landscape Architect • Aix-en-Provence (13)',
        rating: 5,
        comment:
          '20ft wood-clad office cabin installed in a single morning. Great thermal insulation and finish quality well above standard huts.',
        productLabel: '20ft Modular Office Cabin',
      },
    ],
  },
  landingQuoteBanner: {
    eyebrow: '24h Express Quote',
    title: 'Have a custom build or crane-truck delivery to price?',
    subtitle:
      'Share your preferred format, custom workshop options and delivery postcode: our Nice-based team replies within 24 hours.',
    ctaButton: 'Request a free quote',
  },
  quoteSection: {
    breadcrumbHome: 'Home',
    breadcrumbQuote: 'Request a quote',
    eyebrow: '24h Express Quote',
    title: 'Need a tailored quote or delivery estimate?',
    subtitle:
      'Tell us which model you need and your delivery town: our Nice advisors send an all-inclusive quote covering crane-truck transport.',
    customOptionsTitle: 'Custom workshop conversions',
    customOptions: [
      'Thermal insulation & wood lining',
      'Full 230V electrical & LED lighting kit',
      'Window, glazing & personnel door cutouts',
      'Custom exterior RAL spray painting',
      'Crane truck delivery across France & Europe',
    ],
    advisorPhoneLabel: 'Direct advisor line',
    commercialEmailLabel: 'Sales email',
    formTitle: 'Receive a custom quote',
    noCommitmentBadge: 'No obligation',
    nameLabel: 'Full Name / Company *',
    namePlaceholder: 'John Smith / Smith Logistics Ltd',
    emailLabel: 'Email address *',
    emailPlaceholder: 'you@company.com',
    phoneLabel: 'Phone',
    phonePlaceholder: '+33 6 12 34 56 78',
    countryLabel: 'Delivery Country',
    countryNotePrefix: 'Delivery Country:',
    postalLabel: 'Delivery Postcode / City',
    postalPlaceholder: '06000 Nice, France',
    postalNotePrefix: 'Delivery Postcode / City:',
    subjectLabel: 'Desired product or size',
    subjectPlaceholder: 'e.g. 20ft One Trip Insulated Container, Debon Trailer...',
    detailsLabel: 'Project details *',
    detailsPlaceholder:
      'Quantity, condition (new, One Trip, used), crane offloading requirements or workshop modifications...',
    submitBtn: 'Send quote request',
    submittingBtn: 'Sending...',
    defaultSuccess:
      'Your quote request has been sent! A CAREI advisor will contact you within 24 hours.',
    defaultSubject: 'CAREI CONTAINERS Quote Request',
    prefillItemPrefix: 'Quote for:',
    prefillItemBody:
      'Hello,\nI would like to receive a quote (with delivery option) for:\n- Model: {title}\n- Category: {category}\n- Condition: {condition}{year}\n- Listed price: {price}',
    prefillSizePrefix: 'Quote for container size',
    prefillSizeBody:
      'Hello,\nI would like to receive a quote for a {label} container ({dims}, {surface} / {volume}) including delivery.',
  },
  contact: {
    badge: 'CONTACT & QUOTE • NICE, FRANCE',
    title: 'Contact us',
    introStrong: 'CAREI CONTAINERS',
    introText:
      'has specialized since 2021 in selling and renting shipping, offshore, refrigerated and insulated containers, modular cabins, tiny homes, trailers and horseboxes. Our Nice-based team supports businesses and private clients across France and Europe.',
    addressLabel: 'Address',
    phoneLabel: 'Direct telephone',
    emailLabel: 'Sales email',
    hoursTitle: 'Opening hours',
    hours: [
      { day: 'Monday', hours: '09:00 – 18:00', open: true },
      { day: 'Tuesday', hours: '09:00 – 18:00', open: true },
      { day: 'Wednesday', hours: '09:00 – 18:00', open: true },
      { day: 'Thursday', hours: '09:00 – 18:00', open: true },
      { day: 'Friday', hours: '09:00 – 18:00', open: true },
      { day: 'Saturday', hours: '09:00 – 12:00', open: true },
      { day: 'Sunday', hours: 'Closed', open: false },
    ],
    gdprTitle: 'Data Protection (GDPR)',
    gdprTextBefore: 'The information entered is used exclusively by',
    gdprTextAfter:
      'to process your quote or information request. Under GDPR, you may access, correct or delete your data by writing to',
    privacyLink: 'View privacy policy',
    formCardTitle: 'Send us your request',
    formCardSubtitle: 'Personalized response within 24 business hours including crane delivery estimate.',
    freeQuoteBadge: 'Free quote',
    noteTextBefore:
      'Please feel free to contact us for technical specifications on our shipping, insulated, refrigerated and offshore containers, modular cabins, tiny homes and horse trailers, as well as financing or custom conversion options. Thank you for trusting',
    noteTextAfter: '.',
    pillars: [
      {
        eyebrow: 'Headquarters',
        value: '20 Rue Lamartine, 06000 Nice',
        subtitle: 'France • European delivery',
      },
      {
        eyebrow: 'Phone',
        value: '+33 7 54 01 40 68',
        subtitle: 'Mon–Fri 9am–6pm • Sat 9am–12pm',
        href: 'tel:+33754014068',
      },
      {
        eyebrow: 'Email',
        value: 'contact@careicontainers.com',
        subtitle: 'Reply within 24 business hours',
        href: 'mailto:contact@careicontainers.com',
      },
      {
        eyebrow: 'Company ID',
        value: 'SIRET 850 696 691 00029',
        subtitle: 'CAREI CONTAINERS • Since 2021',
      },
    ],
    form: {
      successTitle: 'Thank you for your message!',
      defaultSuccess:
        'Your message has been sent! A CAREI CONTAINERS advisor will respond within 24 hours.',
      nameLabel: 'Full name',
      namePlaceholder: 'John Smith',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'Phone',
      phonePlaceholder: '+33 6 12 34 56 78',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Select a topic...',
      subjects: [
        'Shipping / insulated / reefer container quote',
        'Modular cabin / Tiny Home',
        'Trailer / Horsebox (Cheval Liberté, Debon, Böckmann)',
        'Crane truck delivery & offloading',
        'Business financing & payment',
        'Warranty & after-sales support',
        'Other inquiry',
      ],
      messageLabel: 'Your message',
      messagePlaceholder:
        'Specify container size (8ft to 40ft), desired model, delivery city/postcode or custom options...',
      privacyConsentBefore: 'I accept the',
      privacyConsentLink: 'privacy policy',
      privacyConsentAfter: 'of CAREI CONTAINERS',
      submitBtn: 'Send message',
      submittingBtn: 'Sending...',
    },
  },
  faq: {
    badge: 'CAREI CONTAINERS HELP CENTER',
    title: 'Frequently Asked Questions',
    subtitle:
      'Everything you need to know about shipping, insulated and reefer containers, modular cabins, tiny homes, 8ft to 40ft dimensions, crane delivery and warranties.',
    searchPlaceholder: 'Search a question (e.g. One Trip, 20ft, delivery, warranty...)',
    clearSearch: 'Clear',
    topics: [
      { id: 'all', label: 'All' },
      { id: 'gammes', label: 'Containers & Ranges' },
      { id: 'modulaires', label: 'Cabins & Tiny Homes' },
      { id: 'dimensions', label: "Dimensions (8' to 40')" },
      { id: 'livraison', label: 'Delivery & Payment' },
      { id: 'garanties', label: 'Warranty & Support' },
    ],
    items: [
      {
        id: 'one-trip',
        topic: 'gammes',
        question: 'What is a One Trip container?',
        answer:
          'A One Trip container is a brand-new container that has only completed a single international cargo voyage from its factory. It is in near-new condition, completely watertight with minimal or no signs of wear, at a better price than importing empty.',
      },
      {
        id: 'types-produits',
        topic: 'gammes',
        question: 'What types of products do you sell?',
        answer:
          'CAREI CONTAINERS supplies Dry shipping containers (new, One Trip and used), insulated containers, refrigerated reefer containers, DNV certified offshore containers, modular cabins, tiny homes, as well as box/tipper trailers and horseboxes (Cheval Liberté, Debon, Böckmann) plus high-security padlocks.',
      },
      {
        id: 'avantages-neuf',
        topic: 'gammes',
        question: 'What are the benefits of buying a new container?',
        answer:
          'A new or One Trip container provides over 25 years of service life, intact door gaskets, clean marine-grade flooring, factory anti-corrosion paint and a steel lockbox ideal for long-term storage or conversion projects.',
      },
      {
        id: 'conteneurs-occasion',
        topic: 'gammes',
        question: 'Do you sell used containers?',
        answer:
          'Yes. We stock a wide selection of inspected used containers (Wind & Water Tight and CSC plated). Every unit is checked for light/water tightness, floor strength and smooth door operation prior to dispatch.',
      },
      {
        id: 'conteneur-refrigere',
        topic: 'gammes',
        question: 'What is a refrigerated (reefer) container?',
        answer:
          'A refrigerated (reefer) container is a self-contained mobile cold room fitted with a Carrier, Thermo King or Daikin refrigeration unit adjustable from -25 °C to +25 °C, featuring food-grade stainless walls and aluminium T-bar flooring.',
      },
      {
        id: 'stockage-temporaire',
        topic: 'gammes',
        question: 'Do you offer temporary storage solutions?',
        answer:
          'Yes. We offer both purchase and rental of shipping, insulated or refrigerated containers for construction sites, seasonal peaks, renovations, events or relocations.',
      },
      {
        id: 'personnalisation',
        topic: 'modulaires',
        question: 'Can I customize my container?',
        answer:
          'Yes, our workshop builds custom modular conversions to order: thermal insulation, timber cladding, 230V electrical & LED lighting kits, personnel doors, glazed windows and custom exterior RAL paint finishes.',
      },
      {
        id: 'types-mobile-tiny-homes',
        topic: 'modulaires',
        question: 'What types of Mobile Homes and Tiny Homes do you offer?',
        answer:
          'We supply site offices, modular crew cabins, changing rooms, garden studios and Tiny Homes built on insulated steel frames with double-glazed windows, electrical distribution boards, heaters and steel or timber cladding.',
      },
      {
        id: 'tiny-homes-permanent',
        topic: 'modulaires',
        question: 'Are Tiny Homes suitable for year-round living?',
        answer:
          'Yes. Our habitable cabins and Tiny Homes come with four-season thermal and acoustic insulation, double glazing and standard water, waste and electrical connections for comfortable year-round use.',
      },
      {
        id: 'installation-mobile-tiny',
        topic: 'modulaires',
        question: 'Do you offer installation for mobile homes and tiny homes?',
        answer:
          'Yes. We arrange specialized transport and offloading by crane truck or heavy forklift directly onto your concrete pads or slab after verifying site access in advance.',
      },
      {
        id: 'usage-non-commercial',
        topic: 'modulaires',
        question: 'Can private individuals buy a container for non-commercial use?',
        answer:
          'Absolutely. CAREI CONTAINERS serves private buyers as well as businesses: domestic storage, vehicle/motorbike garage, DIY workshop, secure garden shed or home office.',
      },
      {
        id: 'dimensions-standard',
        topic: 'dimensions',
        question: 'What are the standard container dimensions?',
        answer:
          'Shipping containers follow ISO standards: 2.44 m standard width (2.20 m for 8ft), 2.59 m Standard height or 2.89 m High Cube (+30 cm), and lengths of 8, 9, 10, 20, 30 or 40 feet.',
      },
      {
        id: 'dim-8ft',
        topic: 'dimensions',
        question: 'What are the dimensions of an 8ft container?',
        answer:
          'An 8ft container measures 2.44 m (L) × 2.20 m (W) × 2.26 m (H) externally and 2.28 × 2.11 × 2.05 m internally, giving 4.8 m² floor area and 9.9 m³ volume (4 Euro pallets).',
      },
      {
        id: 'dim-9ft',
        topic: 'dimensions',
        question: 'What are the dimensions of a 9ft container?',
        answer:
          'A 9ft container measures 2.65 m (L) × 2.20 m (W) × 2.26 m (H) externally and 2.48 × 2.11 × 2.05 m internally, providing approx. 5.2 m² floor space and 10.7 m³ volume.',
      },
      {
        id: 'dim-10ft',
        topic: 'dimensions',
        question: 'What are the dimensions of a 10ft container?',
        answer:
          'A 10ft container measures 2.99 m (L) × 2.44 m (W) × 2.59 m (H) externally and 2.83 × 2.35 × 2.39 m internally, providing 6.7 m² floor area and 15.9 m³ volume (5 Euro pallets).',
      },
      {
        id: 'dim-20ft',
        topic: 'dimensions',
        question: 'What are the dimensions of a 20ft container?',
        answer:
          'A 20ft Standard container measures 6.06 m (L) × 2.44 m (W) × 2.59 m (H) externally (2.89 m High Cube) and 5.90 × 2.35 × 2.39 m internally, offering 13.8 m² and 33.1 m³ (11 Euro pallets).',
      },
      {
        id: 'dim-30ft',
        topic: 'dimensions',
        question: 'What are the dimensions of a 30ft container?',
        answer:
          'A 30ft container measures 9.12 m (L) × 2.44 m (W) × 2.59 m (H) externally and 8.93 × 2.35 × 2.39 m internally, providing 21.0 m² floor area and 50.1 m³ volume (18 Euro pallets).',
      },
      {
        id: 'dim-40ft',
        topic: 'dimensions',
        question: 'What are the dimensions of a 40ft container?',
        answer:
          'A 40ft container measures 12.19 m (L) × 2.44 m (W) × 2.59 m (Std) or 2.89 m (High Cube) externally and 12.03 × 2.35 × 2.39 / 2.69 m internally, offering 28.3 m² and 67.7 to 76.2 m³ (25 Euro pallets).',
      },
      {
        id: 'achat-ht',
        topic: 'livraison',
        question: 'Can I buy a container VAT-free?',
        answer:
          'Yes. Eligible businesses with a valid EU intra-community VAT number (delivery outside France) or non-EU export orders can be invoiced excluding VAT following document verification.',
      },
      {
        id: 'moyens-paiement',
        topic: 'livraison',
        question: 'What payment methods do you accept?',
        answer:
          'We accept SEPA bank transfer on proforma invoice, secure card payments (Visa, Mastercard), PayPal and business/private financing plans subject to approval.',
      },
      {
        id: 'delais-livraison',
        topic: 'livraison',
        question: 'What are the container delivery lead times?',
        answer:
          'In-stock containers, modular cabins and trailers are typically delivered within 5 to 10 business days across France and Europe after order confirmation. Custom builds follow the schedule specified on your quote.',
      },
      {
        id: 'deroulement-livraison',
        topic: 'livraison',
        question: 'How does container delivery work?',
        answer:
          'Our haulage partners deliver by self-offloading crane truck directly onto your prepared level ground (with clear HGV access), or by flatbed container chassis if you have lifting equipment on site. A delivery slot is booked in advance.',
      },
      {
        id: 'livraison-europe',
        topic: 'livraison',
        question: 'Do you deliver across Europe?',
        answer:
          'Yes. In addition to metropolitan France, CAREI CONTAINERS delivers to 10 European countries: Germany, Denmark, Hungary, Slovenia, Belgium, the Netherlands, Spain, Norway, Portugal and Italy via our specialized logistics network.',
      },
      {
        id: 'garanties-produits',
        topic: 'garanties',
        question: 'What warranties cover your products?',
        answer:
          'Every product carries a range-specific warranty stated on its product sheet, from 6 months on inspected used units up to 5–10 years on new steel structures and OEM trailers.',
      },
      {
        id: 'couverture-garantie',
        topic: 'garanties',
        question: 'What does the warranty cover?',
        answer:
          'Our warranty covers wind & water tightness, structural integrity of frame, welds and doors, plus supplied equipment operation (electrics, serviced reefer units, trailer axles), excluding impact damage, overloading or unstable ground.',
      },
      {
        id: 'reclamation-garantie',
        topic: 'garanties',
        question: 'How do I make a warranty claim?',
        answer:
          'Email our after-sales desk at contact@careicontainers.com or call +33 7 54 01 40 68 with your invoice number and photos or short videos so our technical team can resolve the issue promptly.',
      },
    ],
    noResultsTitle: 'No questions matched your search.',
    noResultsSubtitle: 'Try another keyword or contact our team in Nice directly.',
    resetBtn: 'Show all questions',
    ctaEyebrow: 'Need more details?',
    ctaTitle: "Didn't find the answer you were looking for?",
    ctaSubtitle:
      'Our sales team responds within 24 hours by email or immediately by phone on +33 7 54 01 40 68.',
    ctaContactBtn: 'Contact us',
    ctaQuoteBtn: 'Request a free quote',
  },
  backToTop: {
    ariaLabel: 'Back to top',
    floatingQuoteLabel: 'Quote',
  },
  productSpecs: {
    sectionTitle: 'Key specifications',
    warrantyLabel: 'Warranty',
    colorLabel: 'Color',
    typeLabel: 'Container type',
    vehicleTypeLabel: 'Model type',
    conditionLabel: 'Condition',
    stockLabel: 'Availability',
    inStockUnits: '{count} in stock',
    outOfStock: 'Out of stock',
    onOrder: 'Made to order',
    defaultColor: 'Subject to stock (RAL on request)',
    warrantyUsed: '6 months (structure & watertightness)',
    warrantyOneTrip: '2 years (structure & watertightness)',
    warrantyNew: '5 years (structure & watertightness)',
    warrantyTrailer: '2 years (manufacturer warranty)',
    typeStandard: 'Standard',
    typeHighCube: 'High Cube',
    typeOpenTop: 'Open Top',
    typeOpenSide: 'Open Side',
    typeDoubleDoor: 'Double Door / Tunnel',
    typeReefer: 'Refrigerated (Reefer)',
    typeInsulated: 'Insulated',
    typeOffshore: 'Offshore DNV',
    typeModular: 'Modular Cabin / Bungalow',
    typeHorseTrailer: 'Horse Trailer',
    typeBoxTrailer: 'Box Van Trailer',
    typeTipperTrailer: 'Tipper Trailer',
    typeTrailer: 'Trailer',
    typeAccessory: 'Accessory / Security',
  },
};

export default en;
