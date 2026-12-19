/**
 * Vyara Estates - Luxury Real Estate Data Models & Curated Portfolio
 * RERA Verified Residences, Trophy Estates, Commercial & Land Investments
 */

// ============================================
// PROPERTY TYPES & CONSTANTS
// ============================================
export const PROPERTY_TYPES = {
  penthouse: { label: 'Penthouse', icon: 'crown', description: 'Top-floor sky residence with private decks' },
  villa: { label: 'Villa', icon: 'home', description: 'Independent luxury estate residence' },
  apartment: { label: 'Apartment', icon: 'building', description: 'Ultra-luxury high-rise condominium' },
  farmhouse: { label: 'Farmhouse', icon: 'tree-pine', description: 'Coastal or orchard weekend retreat with acreage' },
  rowHouse: { label: 'Row House', icon: 'home', description: 'Low-rise architectural townhome' },
  commercial: { label: 'Commercial', icon: 'briefcase', description: 'Grade-A boutique suites & flagship spaces' },
  land: { label: 'Land/Plot', icon: 'map-pin', description: 'Freehold trophy residential & estate parcels' },
  studio: { label: 'Studio/Loft', icon: 'layout', description: 'Compact bespoke pied-a-terre spaces' }
};

export const PROPERTY_STATUS = {
  readyToMove: { label: 'Ready to Move', color: 'emerald', badge: 'Occupancy Certified' },
  underConstruction: { label: 'Under Construction', color: 'amber', badge: 'In Progress' },
  preLaunch: { label: 'Pre-Launch', color: 'violet', badge: 'Early Access' },
  launched: { label: 'Launched', color: 'blue', badge: 'Now Selling' },
  soldOut: { label: 'Sold Out', color: 'gray', badge: 'Fully Subscribed' },
  resale: { label: 'Resale', color: 'orange', badge: 'Owner Listing' }
};

export const POSSESSION_STATUS = {
  immediate: 'Immediate Possession',
  '3months': '3 Months',
  '6months': '6 Months',
  '1year': '1 Year',
  '2years': '2 Years',
  '3years': '3+ Years'
};

export const INQUIRY_TYPES = {
  siteVisit: { label: 'Schedule Site Visit', icon: 'calendar', color: 'blue' },
  virtualTour: { label: 'Live Virtual Tour', icon: 'monitor', color: 'purple' },
  brochure: { label: 'Download Floor Plan & Dossier', icon: 'download', color: 'green' },
  priceNegotiation: { label: 'Private Offer Discussion', icon: 'indian-rupee', color: 'amber' },
  callback: { label: 'Request Advisor Callback', icon: 'phone', color: 'teal' },
  whatsapp: { label: 'WhatsApp Advisory Desk', icon: 'message-circle', color: 'emerald' }
};

export const INQUIRY_STATUS = {
  new: { label: 'Inquiry Logged', color: 'blue', icon: 'sparkles' },
  contacted: { label: 'Advisor Contacted', color: 'cyan', icon: 'phone' },
  siteVisitScheduled: { label: 'Site Visit Scheduled', color: 'purple', icon: 'calendar-check' },
  siteVisitDone: { label: 'Site Visit Completed', color: 'indigo', icon: 'check-circle' },
  negotiation: { label: 'Under Negotiation', color: 'amber', icon: 'handshake' },
  bookingDeposit: { label: 'Token / Booking Paid', color: 'emerald', icon: 'shield-check' },
  closed: { label: 'Deed Registered', color: 'green', icon: 'trophy' },
  cancelled: { label: 'Cancelled', color: 'rose', icon: 'x-circle' }
};

export const LEAD_SOURCES = [
  'Website', 'Private Concierge', 'NRI Desk', 'Referral', 'Walk-in',
  'Architectural Digest Showcase', 'Wealth Management Partner', 'Direct Developer Desk'
];

export const CURRENCY_CONFIG = {
  INR: { symbol: '₹', rate: 1.0, decimals: 0 },
  USD: { symbol: '$', rate: 0.0119, decimals: 2 },
  EUR: { symbol: '€', rate: 0.011, decimals: 2 },
  GBP: { symbol: '£', rate: 0.0094, decimals: 2 },
  AED: { symbol: 'AED ', rate: 0.0437, decimals: 2 },
  SGD: { symbol: 'S$', rate: 0.0159, decimals: 2 },
  AUD: { symbol: 'A$', rate: 0.0183, decimals: 2 },
  CAD: { symbol: 'C$', rate: 0.0165, decimals: 2 }
};

// ============================================
// AMENITIES MASTER LIST
// ============================================
export const AMENITIES_CATEGORIES = {
  wellness: [
    { key: 'pool', label: 'Infinity Swimming Pool', icon: 'waves' },
    { key: 'gym', label: 'Private Fitness Club', icon: 'dumbbell' },
    { key: 'spa', label: 'Holistic Spa & Hammam', icon: 'sparkles' },
    { key: 'yoga', label: 'Zen Meditation Pavilion', icon: 'leaf' },
    { key: 'jogging', label: 'Skyline Jogging Track', icon: 'activity' },
    { key: 'sports', label: 'Squash & Padel Courts', icon: 'trophy' }
  ],
  lifestyle: [
    { key: 'clubhouse', label: 'Members-Only Clubhouse', icon: 'building' },
    { key: 'banquet', label: 'Private Dining & Banquet', icon: 'users' },
    { key: 'theatre', label: 'Dolby Screening Lounge', icon: 'film' },
    { key: 'library', label: 'Collector Cigar & Reading Lounge', icon: 'book' },
    { key: 'workspaces', label: 'Executive Boardrooms', icon: 'laptop' },
    { key: 'petPark', label: 'Landscaped Pet Lawn', icon: 'heart' }
  ],
  convenience: [
    { key: 'concierge', label: '24/7 White-Glove Concierge', icon: 'bell' },
    { key: 'valet', label: 'Chauffeur & Valet Desk', icon: 'car' },
    { key: 'evCharging', label: 'Rapid EV Supercharging', icon: 'zap' },
    { key: 'helipad', label: 'Helipad Access / Jetty', icon: 'compass' },
    { key: 'housekeeping', label: 'On-Demand Estate Butler', icon: 'sparkles' }
  ],
  security: [
    { key: 'cctv', label: 'AI Perimeter Surveillance', icon: 'camera' },
    { key: 'biometric', label: 'Private Biometric Lift', icon: 'fingerprint' },
    { key: 'intercom', label: 'IP Video Intercom', icon: 'monitor' },
    { key: 'fireSafety', label: 'UL-Certified Fire Suppression', icon: 'shield' },
    { key: 'earthquake', label: 'Zone-IV Seismic Frame', icon: 'shield-check' },
    { key: 'guardPatrol', label: '24/7 Diplomatic Guarding', icon: 'lock' }
  ],
  sustainability: [
    { key: 'solar', label: 'Rooftop Solar Microgrid', icon: 'sun' },
    { key: 'rainwater', label: 'Zero-Runoff Water Recycling', icon: 'droplet' },
    { key: 'greenCover', label: 'IGBC Botanical Gardens', icon: 'trees' },
    { key: 'leed', label: 'LEED Platinum Certified', icon: 'award' }
  ],
  smartHome: [
    { key: 'homeAutomation', label: 'Lutron / Control4 Automation', icon: 'cpu' },
    { key: 'smartLocks', label: 'Biometric Access Hardware', icon: 'lock' },
    { key: 'climateControl', label: 'VRV Multi-Zone Climate Control', icon: 'thermometer' },
    { key: 'voiceControl', label: 'Acoustic Scene Presets', icon: 'mic' }
  ]
};

export const ALL_AMENITIES = Object.values(AMENITIES_CATEGORIES).flat();

// ============================================
// LOCATIONS (Major Indian Cities & Micro-markets)
// ============================================
export const CITIES = {
  mumbai: {
    name: 'Mumbai',
    state: 'Maharashtra',
    microMarkets: [
      'Worli', 'South Mumbai', 'BKC', 'Bandra-Khar', 'Juhu', 'Lower Parel',
      'Prabhadevi', 'Powai', 'Alibaug'
    ]
  },
  delhi: {
    name: 'Delhi NCR',
    state: 'Delhi / Haryana',
    microMarkets: [
      'Lutyens Delhi', 'Jor Bagh', 'Vasant Vihar', 'Golf Course Road',
      'DLF Phase 5', 'Sector 42 Gurgaon', 'Chattarpur Farms'
    ]
  },
  bangalore: {
    name: 'Bengaluru',
    state: 'Karnataka',
    microMarkets: [
      'Lavelle Road', 'Sadashivanagar', 'Indiranagar', 'Koramangala',
      'Whitefield', 'Hebbal', 'Devanahalli'
    ]
  },
  hyderabad: {
    name: 'Hyderabad',
    state: 'Telangana',
    microMarkets: [
      'Jubilee Hills', 'Banjara Hills', 'Kokapet', 'Financial District', 'Gachibowli'
    ]
  },
  pune: {
    name: 'Pune',
    state: 'Maharashtra',
    microMarkets: [
      'Koregaon Park', 'Kalyani Nagar', 'Boat Club Road', 'Baner'
    ]
  },
  chennai: {
    name: 'Chennai',
    state: 'Tamil Nadu',
    microMarkets: [
      'Boat Club Road', 'Poes Garden', 'Adyar', 'ECR Waterfront'
    ]
  },
  kolkata: {
    name: 'Kolkata',
    state: 'West Bengal',
    microMarkets: [
      'Chowringhee', 'Ballygunge', 'Alipore'
    ]
  },
  goa: {
    name: 'Goa',
    state: 'Goa',
    microMarkets: [
      'Assagao', 'Moira', 'Reis Magos', 'Dona Paula'
    ]
  }
};

// ============================================
// HERO SLIDES & ARCHITECTURAL CATEGORIES
// ============================================
export const REAL_ESTATE_HERO_SLIDES = [
  {
    id: 0,
    badge: 'Worli Sea Face · Mumbai',
    title: 'Oceanic Imperia Penthouse',
    subtitle: '180° Arabian Sea & Sea-Link Views',
    propertyId: 'prop-001',
    propertyType: 'penthouse',
    priceDisplay: '₹45 Cr',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=88'
  },
  {
    id: 1,
    badge: 'Golf Course Road · Gurgaon',
    title: 'DLF The Camellias Residence',
    subtitle: 'Overlooking Championship Golf Greens',
    propertyId: 'prop-003',
    propertyType: 'apartment',
    priceDisplay: '₹32 Cr',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=88'
  },
  {
    id: 2,
    badge: 'Mandwa Jetty · Alibaug',
    title: 'Casa Bella Sanctuary Estate',
    subtitle: '2.5-Acre Tropical Coastal Retreat',
    propertyId: 'prop-006',
    propertyType: 'farmhouse',
    priceDisplay: '₹19.8 Cr',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=88'
  },
  {
    id: 3,
    badge: 'Lavelle Road · Bengaluru',
    title: 'Cubbon Park Sky Villa',
    subtitle: 'Duplex Glass Pavilion Above the Canopy',
    propertyId: 'prop-004',
    propertyType: 'villa',
    priceDisplay: '₹38 Cr',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=88'
  }
];

export const REAL_ESTATE_CATEGORIES = [
  {
    index: 0,
    tag: 'Category 01 · Sky Estates',
    locationTag: 'Mumbai & Bengaluru',
    title: 'Sky Penthouses',
    subtitle: 'Private Elevator Lobbies & Infinite Horizon Pools',
    desc: 'Ultra-rare crowning residences featuring double-height living pavilions, automated glass facades, private temperature-controlled decks, and uninterrupted skyline views.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85',
    metric1Label: 'Typical Size',
    metric1Val: '4,800 – 9,500 Sq.Ft.',
    metric2Label: 'Price Band',
    metric2Val: '₹28 Cr – ₹95 Cr',
    filterKey: 'penthouse'
  },
  {
    index: 1,
    tag: 'Category 02 · Sovereign Homes',
    locationTag: 'Hyderabad, Chennai & Goa',
    title: 'Independent Villas',
    subtitle: 'Architectural Courtyard Sanctuaries with Acreage',
    desc: 'Freestanding gated villas designed with imported Italian travertine, private lap pools, sculpted Zen gardens, and dedicated staff quarters.',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=85',
    metric1Label: 'Land Parcel',
    metric1Val: '6,000 – 14,000 Sq.Ft.',
    metric2Label: 'Price Band',
    metric2Val: '₹14 Cr – ₹42 Cr',
    filterKey: 'villa'
  },
  {
    index: 2,
    tag: 'Category 03 · Iconic Towers',
    locationTag: 'Delhi NCR & Kolkata',
    title: 'Luxury Condominiums',
    subtitle: 'LEED Platinum Residences with 5-Star Clubhouses',
    desc: 'Golf-facing and landmark tower apartments backed by white-glove hospitality, biometric private lift access, and global architectural pedigrees.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85',
    metric1Label: 'Configurations',
    metric1Val: '4 & 5 BHK Residences',
    metric2Label: 'Price Band',
    metric2Val: '₹12 Cr – ₹36 Cr',
    filterKey: 'apartment'
  },
  {
    index: 3,
    tag: 'Category 04 · Coastal Retreats',
    locationTag: 'Alibaug, Goa & Karjat',
    title: 'Farmhouses & Estates',
    subtitle: 'Private Coconut Groves & Heritage Architecture',
    desc: 'Expansive multi-acre retreats crafted for serene multi-generational getaways, minutes from private speedboats or coastal promenades.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85',
    metric1Label: 'Estate Acreage',
    metric1Val: '1.5 – 4.0 Acres',
    metric2Label: 'Price Band',
    metric2Val: '₹16 Cr – ₹35 Cr',
    filterKey: 'farmhouse'
  },
  {
    index: 4,
    tag: 'Category 05 · Institutional Assets',
    locationTag: 'BKC & Lutyens Delhi',
    title: 'Commercial & Trophy Land',
    subtitle: 'High-Yield Corporate Floors & Freehold Parcels',
    desc: 'Curated institutional-grade commercial floors in India’s flagship business districts and rare freehold residential plots in Lutyens corridors.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
    metric1Label: 'Title Clearance',
    metric1Val: '100% Freehold / RERA',
    metric2Label: 'Target Yield',
    metric2Val: '7.5% – 11% IRR',
    filterKey: 'commercial'
  }
];

export const PILLAR_STAGES = [
  {
    num: 'Stage 01 / 04',
    title: 'Private Off-Market Curation',
    desc: 'Over 40% of our ultra-luxury mandates never reach public listing portals. We match discerning families and family offices with trophy residences tailored to floor, facing, and view preferences.',
    hallmark: 'Stage 01 · Exclusive Portfolio Access',
    counter: '01 / 04',
    metric1: '₹18,000 Cr+',
    metric2: 'Vetted Inventory',
    progress: '25%',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'
  },
  {
    num: 'Stage 02 / 04',
    title: 'RERA & Title Forensic Audit',
    desc: 'Every single asset undergoes a 36-point legal audit covering RERA registration, structural engineer certification, 30-year title chain, OC status, and encumbrance verification.',
    hallmark: 'Stage 02 · Zero-Risk Compliance',
    counter: '02 / 04',
    metric1: '36-Point Audit',
    metric2: 'RERA Verified',
    progress: '50%',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=85'
  },
  {
    num: 'Stage 03 / 04',
    title: 'Chauffeur Site Walkthroughs & Virtual Drones',
    desc: 'Experience sunlit inspections scheduled at golden hour via chauffeur-driven transfers, or tour properties remotely via live 4K architect-guided virtual walkthroughs.',
    hallmark: 'Stage 03 · Bespoke Viewings',
    counter: '03 / 04',
    metric1: 'Global NRI Desk',
    metric2: '4K Live Tours',
    progress: '75%',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85'
  },
  {
    num: 'Stage 04 / 04',
    title: 'Confidential Structuring & Key Handover',
    desc: 'Senior principals lead price benchmarking, escrow structuring, stamp-duty optimization, and white-glove closing through registration and interior onboarding.',
    hallmark: 'Stage 04 · Seamless Closing',
    counter: '04 / 04',
    metric1: 'Dedicated Counsel',
    metric2: 'NRI Repatriation',
    progress: '100%',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'
  }
];

export const REAL_ESTATE_TESTIMONIALS = [
  {
    stars: 5,
    quote: "Vyara Estates sourced our sea-facing Worli duplex off-market and handled the entire RERA title audit before our first flight from London.",
    name: "Vikramaditya & Rhea Kapoor",
    location: "NRI Homeowners · Worli Sea Face, Mumbai"
  },
  {
    stars: 5,
    quote: "Comparing Camellias stacks by solar orientation and golf course elevation made the ₹32 Cr decision effortless. Truly institutional advisory.",
    name: "Raghavendra Singhania",
    location: "Managing Partner · Golf Course Road, Gurugram"
  },
  {
    stars: 5,
    quote: "From chauffeur visits across Lavelle Road to negotiating flexible developer milestone tranches, their discretion and legal rigor are unmatched.",
    name: "Dr. Nandini & Karthik Rao",
    location: "Principals · CBD, Bengaluru"
  }
];

// ============================================
// SAMPLE LUXURY PROPERTIES DATA
// ============================================
export const SAMPLE_PROPERTIES = [
  {
    id: 'prop-001',
    slug: 'oceanic-imperia-worli-sea-face',
    title: 'Oceanic Imperia Sky Penthouse',
    subtitle: 'Worli Sea Face — 180° Uninterrupted Arabian Sea Residence',
    propertyType: 'penthouse',
    status: 'readyToMove',
    price: 450000000,
    originalPrice: 485000000,
    priceType: 'sale',
    pricePerSqft: 85227,
    currency: 'INR',
    location: {
      address: 'Worli Sea Face, Dr. Annie Besant Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400018',
      microMarket: 'Worli',
      latitude: 19.0176,
      longitude: 72.8138,
      landmarks: ['Bandra-Worli Sea Link (500m)', 'Four Seasons Hotel (900m)', 'BKC Tunnel (8 mins)']
    },
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      balconies: 3,
      sqft: 5280,
      carpetArea: 4200,
      floors: 2,
      totalFloors: 42,
      unitFloor: 41,
      parking: 4,
      yearBuilt: 2024,
      possessionStatus: 'immediate',
      reraNumber: 'P51900012345',
      facing: 'West (Arabian Sea)',
      view: '180° Open Arabian Sea & Bandra-Worli Sea Link'
    },
    developer: {
      name: 'Lodha Luxury Collection',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.9,
      projectsDelivered: 45,
      established: 1980
    },
    project: {
      name: 'Seamont Signature Towers',
      totalTowers: 2,
      totalUnits: 120,
      occupancyRate: 95
    },
    features: [
      'Private high-speed elevator foyer',
      'Heated infinity plunge terrace',
      'Temperature-controlled 200-bottle wine cellar',
      'Lutron Home Automation & acoustic drapes',
      'Book-matched Statuario Italian marble',
      'Gaggenau & Miele integrated culinary studio',
      '3 walk-in dressing ateliers + staff wing'
    ],
    amenities: ['pool', 'gym', 'spa', 'clubhouse', 'concierge', 'valet', 'cctv', 'biometric', 'fireSafety', 'solar', 'homeAutomation', 'smartLocks'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ],
      virtualTourUrl: 'https://my.matterport.com/show/?m=sample-tour-1'
    },
    tags: ['sea-facing', 'duplex', 'readyToMove', 'ultra-premium', 'nri-favorite'],
    inquiryCount: 47,
    viewCount: 1234,
    favoritesCount: 89,
    isFeatured: true,
    isExclusive: true,
    commission: 1.5,
    maintenanceCharges: 45000,
    propertyTax: 1200000,
    createdAt: '2026-09-15T10:00:00Z'
  },
  {
    id: 'prop-002',
    slug: 'the-42-kolkata-premium',
    title: 'The 42 Horizon Suite',
    subtitle: 'Chowringhee — Iconic 65-Storey Tower Overlooking Maidan',
    propertyType: 'apartment',
    status: 'readyToMove',
    price: 185000000,
    priceType: 'sale',
    pricePerSqft: 42045,
    currency: 'INR',
    location: {
      address: '42B, Jawaharlal Nehru Road, Chowringhee',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700071',
      microMarket: 'Chowringhee',
      latitude: 22.5543,
      longitude: 88.3512,
      landmarks: ['Victoria Memorial (300m)', 'Maidan Park (200m)', 'Bengal Club (450m)']
    },
    specs: {
      bedrooms: 4,
      bathrooms: 5,
      balconies: 2,
      sqft: 4400,
      carpetArea: 3500,
      floors: 1,
      totalFloors: 65,
      unitFloor: 52,
      parking: 3,
      yearBuilt: 2023,
      possessionStatus: 'immediate',
      reraNumber: 'HIRA/P/KOL/2021/000123',
      facing: 'East (Victoria Memorial View)',
      view: 'Panoramic Maidan Greens & Hooghly Riverfront'
    },
    developer: {
      name: 'Mani Group & Alcove Realty',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.8,
      projectsDelivered: 12,
      established: 1995
    },
    project: {
      name: 'The 42 Chowringhee',
      totalTowers: 1,
      totalUnits: 56,
      occupancyRate: 98
    },
    features: [
      'Full-floor single residence per level',
      'Triple-height grand salon',
      'Häcker German modular kitchen',
      'Private temperature-controlled plunge deck',
      '3-side cross ventilation with acoustic glazing',
      'Separate service elevator & domestic wing'
    ],
    amenities: ['pool', 'gym', 'spa', 'clubhouse', 'banquet', 'theatre', 'concierge', 'valet', 'evCharging', 'cctv', 'biometric', 'fireSafety', 'solar', 'rainwater', 'greenCover', 'homeAutomation'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ],
      virtualTourUrl: 'https://my.matterport.com/show/?m=sample-tour-2'
    },
    tags: ['landmark', 'readyToMove', 'high-rise', 'single-floor'],
    inquiryCount: 32,
    viewCount: 892,
    favoritesCount: 56,
    isFeatured: true,
    isExclusive: false,
    commission: 1.5,
    maintenanceCharges: 35000,
    propertyTax: 800000,
    createdAt: '2026-08-10T10:00:00Z'
  },
  {
    id: 'prop-003',
    slug: 'dlf-camellias-gurgaon-golf-course-road',
    title: 'DLF The Camellias Golf Estate',
    subtitle: 'Golf Course Road — Championship Aravalli & Sanctuary Greens',
    propertyType: 'apartment',
    status: 'readyToMove',
    price: 320000000,
    priceType: 'sale',
    pricePerSqft: 78048,
    currency: 'INR',
    location: {
      address: 'Sector 42, Golf Course Road',
      city: 'Gurgaon',
      region: 'Delhi NCR',
      state: 'Haryana',
      pincode: '122002',
      microMarket: 'Golf Course Road',
      latitude: 28.4595,
      longitude: 77.0266,
      landmarks: ['DLF Golf & Country Club (100m)', 'Horizon Center (1.2km)', 'IGI Airport (18 mins)']
    },
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      balconies: 3,
      sqft: 4100,
      carpetArea: 3280,
      floors: 1,
      totalFloors: 44,
      unitFloor: 38,
      parking: 4,
      yearBuilt: 2022,
      possessionStatus: 'immediate',
      reraNumber: 'RC/REP/HARERA/GGM/345/2020',
      facing: 'North (Golf Course Facing)',
      view: '18-Hole Gary Player Golf Course & Aravalli Reserve'
    },
    developer: {
      name: 'DLF Limited',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.8,
      projectsDelivered: 150,
      established: 1946
    },
    project: {
      name: 'DLF The Camellias',
      totalTowers: 7,
      totalUnits: 400,
      occupancyRate: 92
    },
    features: [
      'Private elevator lobby & biometric sanctuary',
      'Expansive 12-ft deep wraparound sky decks',
      'LEED Platinum certified air-filtration envelope',
      'Access to 1,60,000 sq.ft. Camellias Clubhouse',
      'Dual chef kitchens (wet & show) with Miele suite',
      'Dedicated chauffeur lounge & staff residence'
    ],
    amenities: ['pool', 'gym', 'spa', 'clubhouse', 'banquet', 'concierge', 'valet', 'evCharging', 'cctv', 'biometric', 'fireSafety', 'earthquake', 'solar', 'rainwater', 'greenCover', 'homeAutomation', 'smartLocks', 'climateControl'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ],
      virtualTourUrl: 'https://my.matterport.com/show/?m=sample-tour-3'
    },
    tags: ['golf-facing', 'readyToMove', 'ultra-premium', 'nri-favorite'],
    inquiryCount: 58,
    viewCount: 2100,
    favoritesCount: 134,
    isFeatured: true,
    isExclusive: true,
    commission: 1.0,
    maintenanceCharges: 42000,
    propertyTax: 1000000,
    createdAt: '2026-10-02T10:00:00Z'
  },
  {
    id: 'prop-004',
    slug: 'kingfisher-sky-villa-bengaluru',
    title: 'Cubbon Canopy Sky Villa',
    subtitle: 'Lavelle Road / CBD — Cantilevered Duplex Residence Overlooking Park',
    propertyType: 'villa',
    status: 'readyToMove',
    price: 380000000,
    priceType: 'sale',
    pricePerSqft: 68500,
    currency: 'INR',
    location: {
      address: '24 Vittal Mallya Road, Ashok Nagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001',
      microMarket: 'Lavelle Road',
      latitude: 12.9716,
      longitude: 77.5946,
      landmarks: ['Cubbon Park (150m)', 'JW Marriott (50m)', 'MG Road Metro (600m)']
    },
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      balconies: 4,
      sqft: 5540,
      carpetArea: 4450,
      floors: 2,
      totalFloors: 34,
      unitFloor: 29,
      parking: 4,
      yearBuilt: 2024,
      possessionStatus: 'immediate',
      reraNumber: 'PRM/KA/RERA/1251/446/PR/1901',
      facing: 'North-East (Park Facing)',
      view: '300-Acre Cubbon Park Green Canopy'
    },
    developer: {
      name: 'Prestige Group & UB Estates',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.9,
      projectsDelivered: 84,
      established: 1986
    },
    project: {
      name: 'The Sovereign Residences',
      totalTowers: 3,
      totalUnits: 81,
      occupancyRate: 94
    },
    features: [
      'Cantilevered 45-ft heated infinity lap pool',
      'Double-height glass courtyard overlooking Cubbon Park',
      'Dedicated private office & library mezzanine',
      'Home spa pavilion with infrared sauna',
      '4 Climate-controlled closed car bays'
    ],
    amenities: ['pool', 'gym', 'spa', 'clubhouse', 'concierge', 'valet', 'helipad', 'cctv', 'biometric', 'leed', 'homeAutomation'],
    images: {
      hero: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ],
      virtualTourUrl: 'https://my.matterport.com/show/?m=sample-tour-4'
    },
    tags: ['sky-villa', 'park-view', 'exclusive', 'cbd'],
    inquiryCount: 41,
    viewCount: 1560,
    favoritesCount: 98,
    isFeatured: true,
    isExclusive: true,
    commission: 1.5,
    maintenanceCharges: 38000,
    propertyTax: 920000,
    createdAt: '2026-10-12T10:00:00Z'
  },
  {
    id: 'prop-005',
    slug: 'banjara-crown-jubilee-hills-villa',
    title: 'Jubilee Crest Courtyard Villa',
    subtitle: 'Road No. 45, Jubilee Hills — Gated Heritage Stone Mansion',
    propertyType: 'villa',
    status: 'readyToMove',
    price: 245000000,
    originalPrice: 270000000,
    priceType: 'sale',
    pricePerSqft: 39516,
    currency: 'INR',
    location: {
      address: 'Road No. 45, Jubilee Hills Enclave',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500033',
      microMarket: 'Jubilee Hills',
      latitude: 17.4326,
      longitude: 78.4071,
      landmarks: ['KBR National Park (600m)', 'Apollo Jubilee Hills (1.1km)', 'HITEC City (12 mins)']
    },
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      balconies: 3,
      sqft: 6200,
      carpetArea: 5400,
      floors: 3,
      totalFloors: 3,
      unitFloor: 1,
      parking: 5,
      yearBuilt: 2024,
      possessionStatus: 'immediate',
      reraNumber: 'P02400004512',
      facing: 'East (Vastu Compliant)',
      view: 'Private Courtyard Lotus Pond & KBR Forest Belt'
    },
    developer: {
      name: 'My Home & Phoenix Fine Living',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.7,
      projectsDelivered: 29,
      established: 1998
    },
    project: {
      name: 'Crest Estates Jubilee',
      totalTowers: 0,
      totalUnits: 18,
      occupancyRate: 88
    },
    features: [
      '100% Vastu-compliant East-facing plan',
      'Private central water court & koi gallery',
      'Basement Dolby Atmos home cinema (12 seats)',
      'Internal hydraulic glass residence elevator',
      'Solar hybrid backup + private EV wallbox'
    ],
    amenities: ['pool', 'gym', 'theatre', 'concierge', 'evCharging', 'cctv', 'guardPatrol', 'solar', 'rainwater', 'greenCover'],
    images: {
      hero: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    tags: ['vastu', 'courtyard', 'gated', 'readyToMove'],
    inquiryCount: 29,
    viewCount: 940,
    favoritesCount: 64,
    isFeatured: true,
    isExclusive: false,
    commission: 1.5,
    maintenanceCharges: 28000,
    propertyTax: 480000,
    createdAt: '2026-10-18T10:00:00Z'
  },
  {
    id: 'prop-006',
    slug: 'casa-bella-alibaug-farmhouse-estate',
    title: 'Casa Bella Orchard Farmhouse',
    subtitle: 'Sasawane & Mandwa — 2.5-Acre Coastal Sanctuary Retreat',
    propertyType: 'farmhouse',
    status: 'readyToMove',
    price: 198000000,
    priceType: 'sale',
    pricePerSqft: 24750,
    currency: 'INR',
    location: {
      address: 'Sasawane Coastal Road, Alibaug',
      city: 'Alibaug',
      region: 'Mumbai',
      state: 'Maharashtra',
      pincode: '402201',
      microMarket: 'Mandwa Jetty Belt',
      latitude: 18.7815,
      longitude: 72.8712,
      landmarks: ['Mandwa Ro-Pax Jetty (7 mins)', 'Gateway of India Speedboat (18 mins)', 'Awas Beach (5 mins)']
    },
    specs: {
      bedrooms: 6,
      bathrooms: 7,
      balconies: 4,
      sqft: 8000,
      carpetArea: 6800,
      floors: 2,
      totalFloors: 2,
      unitFloor: 1,
      parking: 8,
      yearBuilt: 2024,
      possessionStatus: 'immediate',
      reraNumber: 'P52000051109',
      facing: 'West (Coastal Breeze)',
      view: 'Private Mango & Coconut Orchard + Sunset Pool Deck'
    },
    developer: {
      name: 'Studio Mumbai Bespoke Builds',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.9,
      projectsDelivered: 19,
      established: 2005
    },
    project: {
      name: 'Casa Bella Private Acreage',
      totalTowers: 0,
      totalUnits: 1,
      occupancyRate: 100
    },
    features: [
      '2.5-acre freehold gated estate with organic grove',
      '65-foot saltwater mosaic pool & sunken bar pavilion',
      'Burma teak colonnaded verandas & outdoor rain showers',
      'Separate 2-bedroom guest cottage + concierge quarters',
      'Custom solar microgrid + deep-borewell filtration'
    ],
    amenities: ['pool', 'yoga', 'banquet', 'helipad', 'housekeeping', 'cctv', 'guardPatrol', 'solar', 'rainwater', 'greenCover'],
    images: {
      hero: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    tags: ['farmhouse', 'coastal', 'acreage', 'weekend-estate'],
    inquiryCount: 38,
    viewCount: 1410,
    favoritesCount: 112,
    isFeatured: true,
    isExclusive: true,
    commission: 2.0,
    maintenanceCharges: 22000,
    propertyTax: 210000,
    createdAt: '2026-10-25T10:00:00Z'
  },
  {
    id: 'prop-007',
    slug: 'koregaon-park-pavilion-pune',
    title: 'The Koregaon Park Atelier',
    subtitle: 'Lane 7, Koregaon Park — Tree-Canopy Boutique Low-Rise Residence',
    propertyType: 'rowHouse',
    status: 'underConstruction',
    price: 89000000,
    originalPrice: 96000000,
    priceType: 'sale',
    pricePerSqft: 26176,
    currency: 'INR',
    location: {
      address: 'North Main Road, Lane 7, Koregaon Park',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
      microMarket: 'Koregaon Park',
      latitude: 18.5362,
      longitude: 73.8939,
      landmarks: ['Osho Teerth Park (250m)', 'Bund Garden (900m)', 'Pune Airport (14 mins)']
    },
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      balconies: 3,
      sqft: 3400,
      carpetArea: 2750,
      floors: 2,
      totalFloors: 6,
      unitFloor: 4,
      parking: 3,
      yearBuilt: 2027,
      possessionStatus: '1year',
      reraNumber: 'P52100049821',
      facing: 'North-West',
      view: 'Ancient Banyan Avenue & Zen Courtyard'
    },
    developer: {
      name: 'Panchshil Signature Living',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.8,
      projectsDelivered: 36,
      established: 2002
    },
    project: {
      name: 'Pavilion Lane 7',
      totalTowers: 2,
      totalUnits: 24,
      occupancyRate: 75
    },
    features: [
      'Private garden terrace with vertical herb walls',
      'Bespoke Poggenpohl kitchen cabinetry',
      'Acoustic triple-glazed floor-to-ceiling openings',
      'Private roof lounge for residents only'
    ],
    amenities: ['pool', 'gym', 'yoga', 'library', 'workspaces', 'evCharging', 'biometric', 'leed', 'homeAutomation'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    tags: ['boutique', 'tree-canopy', 'under-construction'],
    inquiryCount: 19,
    viewCount: 620,
    favoritesCount: 41,
    isFeatured: false,
    isExclusive: false,
    commission: 1.5,
    maintenanceCharges: 18000,
    propertyTax: 195000,
    createdAt: '2026-11-01T10:00:00Z'
  },
  {
    id: 'prop-008',
    slug: 'boat-club-imperial-chennai',
    title: 'Boat Club Regency Mansion',
    subtitle: '3rd Avenue, Boat Club Road — Prestigious Heritage Estate',
    propertyType: 'villa',
    status: 'readyToMove',
    price: 290000000,
    priceType: 'sale',
    pricePerSqft: 44615,
    currency: 'INR',
    location: {
      address: '3rd Avenue, Boat Club Road, RA Puram',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600028',
      microMarket: 'Boat Club Road',
      latitude: 13.0258,
      longitude: 80.2533,
      landmarks: ['Madras Boat Club (150m)', 'Adyar Gate (700m)', 'Marina Coast (10 mins)']
    },
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      balconies: 3,
      sqft: 6500,
      carpetArea: 5600,
      floors: 2,
      totalFloors: 2,
      unitFloor: 1,
      parking: 5,
      yearBuilt: 2023,
      possessionStatus: 'immediate',
      reraNumber: 'TN/29/Building/0219/2023',
      facing: 'North (Corner Plot)',
      view: 'Lush Heritage Avenue & Private Formal Lawns'
    },
    developer: {
      name: 'Hiranandani & Lancor Bespoke',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.7,
      projectsDelivered: 24,
      established: 1991
    },
    project: {
      name: 'Regency Boat Club',
      totalTowers: 0,
      totalUnits: 6,
      occupancyRate: 100
    },
    features: [
      '2.5-Ground (6,000 sq.ft.) ultra-prime corner plot',
      'Chettinad teak double doors with contemporary glass atrium',
      'Private temperature-controlled lap pool & courtyard',
      'Backup diesel generator + rooftop solar'
    ],
    amenities: ['pool', 'gym', 'concierge', 'valet', 'cctv', 'biometric', 'guardPatrol', 'solar', 'rainwater'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    tags: ['heritage', 'corner-plot', 'luxury'],
    inquiryCount: 22,
    viewCount: 730,
    favoritesCount: 51,
    isFeatured: true,
    isExclusive: false,
    commission: 1.5,
    maintenanceCharges: 24000,
    propertyTax: 510000,
    createdAt: '2026-11-05T10:00:00Z'
  },
  {
    id: 'prop-009',
    slug: 'amritara-assagao-goa-villa',
    title: 'Quinta da Paz — Assagao Villa',
    subtitle: 'Assagao, North Goa — Restored Indo-Portuguese Courtyard Villa',
    propertyType: 'farmhouse',
    status: 'readyToMove',
    price: 145000000,
    originalPrice: 158000000,
    priceType: 'sale',
    pricePerSqft: 32222,
    currency: 'INR',
    location: {
      address: 'Bairo Alto, Assagao Valley',
      city: 'Goa',
      state: 'Goa',
      pincode: '403507',
      microMarket: 'Assagao',
      latitude: 15.5964,
      longitude: 73.7758,
      landmarks: ['Gunpowder Assagao (400m)', 'Anjuna Cliffside (8 mins)', 'Mopa Int. Airport (28 mins)']
    },
    specs: {
      bedrooms: 4,
      bathrooms: 5,
      balconies: 3,
      sqft: 4500,
      carpetArea: 3900,
      floors: 2,
      totalFloors: 2,
      unitFloor: 1,
      parking: 3,
      yearBuilt: 2024,
      possessionStatus: 'immediate',
      reraNumber: 'PRGO09242110',
      facing: 'South-East',
      view: 'Protected Forest Canopy & Mosaic Courtyard Pool'
    },
    developer: {
      name: 'Vianaar & Boutique Goa',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.9,
      projectsDelivered: 22,
      established: 2011
    },
    project: {
      name: 'Quinta da Paz Assagao',
      totalTowers: 0,
      totalUnits: 4,
      occupancyRate: 100
    },
    features: [
      'Genuine laterite stone & hand-painted Azulejo tile facade',
      'Private infinity saltwater pool nestled in frangipani palms',
      'Turnkey designer furniture & estate rental management',
      'High seasonal holiday-yield asset (8.5% net rental yield)'
    ],
    amenities: ['pool', 'yoga', 'housekeeping', 'evCharging', 'cctv', 'guardPatrol', 'greenCover', 'smartLocks'],
    images: {
      hero: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    tags: ['goa', 'villa', 'yield-asset', 'turnkey'],
    inquiryCount: 44,
    viewCount: 1680,
    favoritesCount: 121,
    isFeatured: true,
    isExclusive: false,
    commission: 2.0,
    maintenanceCharges: 16000,
    propertyTax: 95000,
    createdAt: '2026-11-10T10:00:00Z'
  },
  {
    id: 'prop-010',
    slug: 'one-bkc-diplomatic-commercial-suite',
    title: 'One BKC Sovereign HQ Floor',
    subtitle: 'Bandra-Kurla Complex — Grade-A LEED Platinum Executive Suite (Lease)',
    propertyType: 'commercial',
    status: 'readyToMove',
    price: 950000,
    priceType: 'rent',
    pricePerSqft: 380,
    currency: 'INR',
    location: {
      address: 'C-66, G Block, Bandra-Kurla Complex',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400051',
      microMarket: 'BKC',
      latitude: 19.0652,
      longitude: 72.8676,
      landmarks: ['US Consulate General (200m)', 'Jio World Plaza (400m)', 'Sea Link Connector (5 mins)']
    },
    specs: {
      bedrooms: 0,
      bathrooms: 4,
      balconies: 1,
      sqft: 2500,
      carpetArea: 1950,
      floors: 1,
      totalFloors: 20,
      unitFloor: 15,
      parking: 5,
      yearBuilt: 2022,
      possessionStatus: 'immediate',
      reraNumber: 'P51800001122',
      facing: 'North-East',
      view: 'Mithi Greenway & Jio World Skyline'
    },
    developer: {
      name: 'Radius & Blackstone REIT',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.8,
      projectsDelivered: 18,
      established: 2012
    },
    project: {
      name: 'One BKC Sovereign Wing',
      totalTowers: 3,
      totalUnits: 90,
      occupancyRate: 97
    },
    features: [
      'Furnished Family Office / Sovereign Boutique layout',
      '14-seat acoustic partner boardroom',
      'Private pantry & executive VIP waiting salon',
      '24/7 twin UPS chiller + LEED Platinum air quality'
    ],
    amenities: ['concierge', 'valet', 'workspaces', 'evCharging', 'cctv', 'biometric', 'fireSafety', 'leed'],
    images: {
      hero: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    tags: ['commercial', 'bkc', 'for-rent', 'family-office'],
    inquiryCount: 18,
    viewCount: 540,
    favoritesCount: 28,
    isFeatured: false,
    isExclusive: false,
    commission: 1.0,
    maintenanceCharges: 45000,
    propertyTax: 0,
    createdAt: '2026-11-12T10:00:00Z'
  },
  {
    id: 'prop-011',
    slug: 'vasant-vihar-diplomatic-lease',
    title: 'Vasant Vihar Embassy Villa',
    subtitle: 'South Delhi — Newly Built Fully Serviced Residence (Lease)',
    propertyType: 'rowHouse',
    status: 'readyToMove',
    price: 675000,
    priceType: 'rent',
    pricePerSqft: 187,
    currency: 'INR',
    location: {
      address: 'B-Block, Vasant Vihar',
      city: 'Delhi',
      region: 'Delhi NCR',
      state: 'Delhi',
      pincode: '110057',
      microMarket: 'Vasant Vihar',
      latitude: 28.5603,
      longitude: 77.1617,
      landmarks: ['Priya Diplomatic Enclave (300m)', 'Chanakyapuri Embassies (6 mins)', 'IGI Airport (12 mins)']
    },
    specs: {
      bedrooms: 4,
      bathrooms: 5,
      balconies: 3,
      sqft: 3600,
      carpetArea: 3100,
      floors: 1,
      totalFloors: 4,
      unitFloor: 2,
      parking: 3,
      yearBuilt: 2025,
      possessionStatus: 'immediate',
      reraNumber: 'DLRERA2025P0019',
      facing: 'Park Facing',
      view: 'Manicured Embassy Park & Tree-Lined Avenue'
    },
    developer: {
      name: 'Atelier Lutyens Fine Homes',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.8,
      projectsDelivered: 42,
      established: 1990
    },
    project: {
      name: 'Vasant Enclave Bespoke',
      totalTowers: 1,
      totalUnits: 4,
      occupancyRate: 100
    },
    features: [
      'Diplomatic-grade perimeter & CCTV security booth',
      'Private elevator access direct into living hall',
      'Imported Gaggenau modular kitchen & wine cooler',
      'Available for long-term corporate / embassy lease'
    ],
    amenities: ['gym', 'concierge', 'evCharging', 'cctv', 'biometric', 'guardPatrol', 'homeAutomation', 'climateControl'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    tags: ['embassy-lease', 'delhi', 'park-facing', 'for-rent'],
    inquiryCount: 25,
    viewCount: 680,
    favoritesCount: 39,
    isFeatured: false,
    isExclusive: true,
    commission: 1.0,
    maintenanceCharges: 15000,
    propertyTax: 0,
    createdAt: '2026-11-18T10:00:00Z'
  },
  {
    id: 'prop-012',
    slug: 'jor-bagh-lutyens-freehold-estate-plot',
    title: 'Jor Bagh Freehold Heritage Parcel',
    subtitle: 'Central Delhi — Rare 1,150 Sq.Yd. Bungalow Plot Near Lodhi Gardens',
    propertyType: 'land',
    status: 'preLaunch',
    price: 650000000,
    priceType: 'sale',
    pricePerSqft: 62801,
    currency: 'INR',
    location: {
      address: 'Jor Bagh Avenue, Near Safdarjung Tomb',
      city: 'Delhi',
      region: 'Delhi NCR',
      state: 'Delhi',
      pincode: '110003',
      microMarket: 'Jor Bagh / Lutyens Fringe',
      latitude: 28.5877,
      longitude: 77.2131,
      landmarks: ['Lodhi Gardens (100m)', 'Khan Market (800m)', 'India Gate (2.5km)']
    },
    specs: {
      bedrooms: 0,
      bathrooms: 0,
      balconies: 0,
      sqft: 10350,
      carpetArea: 10350,
      floors: 0,
      totalFloors: 4,
      unitFloor: 0,
      parking: 10,
      yearBuilt: 2026,
      possessionStatus: '3months',
      reraNumber: 'FREEHOLD-NDMC-JB09',
      facing: 'North-East (Facing Park)',
      view: 'Direct Lodhi Gardens Heritage Dome & Canopies'
    },
    developer: {
      name: 'Private Sovereign Mandate',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 5.0,
      projectsDelivered: 8,
      established: 1975
    },
    project: {
      name: 'Jor Bagh Trophy Parcel',
      totalTowers: 0,
      totalUnits: 1,
      occupancyRate: 100
    },
    features: [
      'Unencumbered single-family freehold mutation complete',
      'Sanctioned FAR allowing Basement + Stilt + 4 bespoke floors',
      'Directly overlooking 90-acre Lodhi Botanical Gardens',
      'Architectural concept plans by Studio Lotus included'
    ],
    amenities: ['cctv', 'guardPatrol', 'greenCover', 'solar', 'rainwater'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    tags: ['freehold', 'lutyens', 'land', 'ultra-rare'],
    inquiryCount: 14,
    viewCount: 1120,
    favoritesCount: 77,
    isFeatured: true,
    isExclusive: true,
    commission: 1.0,
    maintenanceCharges: 0,
    propertyTax: 1400000,
    createdAt: '2026-12-01T10:00:00Z'
  }
];

export const SAMPLE_INQUIRIES = [
  {
    inquiryId: 'INQ-90421',
    date: '14 Dec 2026',
    type: 'siteVisit',
    status: 'Site Visit Scheduled',
    statusType: 'siteVisitScheduled',
    customer: {
      name: 'Vikramaditya Kapoor',
      phone: '+91 98200 54321',
      email: 'v.kapoor@example.com'
    },
    property: SAMPLE_PROPERTIES[0],
    preferredDate: '22 Dec 2026',
    preferredTime: '04:30 PM (Sunset Sea-Link Inspection)',
    advisorName: 'Arjun Malhotra · Principal Director',
    notes: 'Please keep approved floor plan stack & RERA certificate ready for technical walk.',
    steps: [
      { label: 'Inquiry Logged', date: '14 Dec, 11:20 AM', done: true, desc: 'Private mandate registered for Oceanic Imperia.' },
      { label: 'Principal Advisor Contacted', date: '14 Dec, 01:45 PM', done: true, desc: 'RERA dossier & floor plates shared on WhatsApp.' },
      { label: 'Site Visit Scheduled', date: '22 Dec, 04:30 PM', done: true, desc: 'Chauffeur Mercedes S-Class confirmed from BKC.' },
      { label: 'Under Negotiation', date: 'Pending Visit', done: false, desc: 'Private pricing & payment schedule review.' },
      { label: 'Deed Registered', date: 'Pending', done: false, desc: 'Escrow closing & key handover.' }
    ]
  },
  {
    inquiryId: 'INQ-88104',
    date: '09 Dec 2026',
    type: 'priceNegotiation',
    status: 'Under Negotiation',
    statusType: 'negotiation',
    customer: {
      name: 'Raghavendra Singhania',
      phone: '+91 98111 77890',
      email: 'r.singhania@example.com'
    },
    property: SAMPLE_PROPERTIES[2],
    preferredDate: '12 Dec 2026',
    preferredTime: '11:00 AM',
    advisorName: 'Meera Devgun · North India Head',
    notes: 'Looking for top-third elevation stack facing hole 7.',
    steps: [
      { label: 'Inquiry Logged', date: '09 Dec, 09:40 AM', done: true, desc: 'Request submitted for DLF The Camellias.' },
      { label: 'Principal Advisor Contacted', date: '09 Dec, 10:15 AM', done: true, desc: 'Shortlisted 2 high-floor inventory stacks.' },
      { label: 'Site Visit Completed', date: '12 Dec, 11:30 AM', done: true, desc: 'Attended clubhouse walkthrough & mock residence tour.' },
      { label: 'Under Negotiation', date: 'Active Term Sheet', done: true, desc: 'Letter of Intent submitted to developer desk.' },
      { label: 'Deed Registered', date: 'Expected 28 Dec', done: false, desc: 'Sub-registrar documentation & final transfer.' }
    ]
  }
];
