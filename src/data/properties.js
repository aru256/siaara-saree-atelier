/**
 * कला KRUTI by Vyara - Luxury Real Estate Data Models
 * Premium Properties, Developers, and Inquiry Management
 */

// ============================================
// PROPERTY TYPES & CONSTANTS
// ============================================
export const PROPERTY_TYPES = {
  villa: { label: 'Villa', icon: 'home', description: 'Independent luxury residence' },
  apartment: { label: 'Apartment', icon: 'building', description: 'High-rise luxury apartment' },
  penthouse: { label: 'Penthouse', icon: 'crown', description: 'Top-floor exclusive residence' },
  land: { label: 'Land/Plot', icon: 'map-pin', description: 'Premium residential/commercial plots' },
  commercial: { label: 'Commercial', icon: 'briefcase', description: 'Office, retail, showroom spaces' },
  farmhouse: { label: 'Farmhouse', icon: 'tree-pine', description: 'Weekend retreat with acreage' },
  rowHouse: { label: 'Row House', icon: 'home', description: 'Low-rise attached luxury homes' },
  studio: { label: 'Studio/Loft', icon: 'layout', description: 'Compact premium living spaces' }
};

export const PROPERTY_STATUS = {
  readyToMove: { label: 'Ready to Move', color: 'emerald', badge: '✓ Occupancy Certified' },
  underConstruction: { label: 'Under Construction', color: 'amber', badge: '🏗 In Progress' },
  preLaunch: { label: 'Pre-Launch', color: 'violet', badge: '🚀 Early Access' },
  launched: { label: 'Launched', color: 'blue', badge: '📋 Now Selling' },
  soldOut: { label: 'Sold Out', color: 'gray', badge: '✓ Fully Subscribed' },
  resale: { label: 'Resale', color: 'orange', badge: '🔄 Owner Listing' }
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
  virtualTour: { label: 'Virtual Tour', icon: 'monitor', color: 'purple' },
  brochure: { label: 'Download Brochure', icon: 'download', color: 'green' },
  priceNegotiation: { label: 'Price Discussion', icon: 'indian-rupee', color: 'amber' },
  callback: { label: 'Request Callback', icon: 'phone', color: 'teal' },
  whatsapp: { label: 'WhatsApp Chat', icon: 'message-circle', color: 'emerald' }
};

export const INQUIRY_STATUS = {
  new: { label: 'New Lead', color: 'blue', icon: 'sparkles' },
  contacted: { label: 'Contacted', color: 'cyan', icon: 'phone' },
  siteVisitScheduled: { label: 'Site Visit Booked', color: 'purple', icon: 'calendar-check' },
  siteVisitDone: { label: 'Site Visit Completed', color: 'indigo', icon: 'check-circle' },
  negotiation: { label: 'Under Negotiation', color: 'amber', icon: 'handshake' },
  bookingDeposit: { label: 'Booking Deposit Paid', color: 'emerald', icon: 'shield-check' },
  closed: { label: 'Deal Closed', color: 'green', icon: 'trophy' },
  lost: { label: 'Lost', color: 'gray', icon: 'x-circle' }
};

export const LEAD_SOURCES = [
  'Website', 'Google Search', 'Social Media', 'Referral', 'Walk-in',
  'MagicBricks', '99acres', 'Housing.com', 'NoBroker', 'Property Expo',
  'Newspaper', 'Hoarding', 'Agent', 'Existing Customer', 'Corporate Tie-up'
];

// ============================================
// AMENITIES MASTER LIST
// ============================================
export const AMENITIES_CATEGORIES = {
  wellness: [
    { key: 'pool', label: 'Swimming Pool', icon: 'waves' },
    { key: 'gym', label: 'Fitness Center', icon: 'dumbbell' },
    { key: 'spa', label: 'Spa & Sauna', icon: 'sparkles' },
    { key: 'yoga', label: 'Yoga/Meditation Deck', icon: 'leaf' },
    { key: 'jogging', label: 'Jogging Track', icon: 'activity' },
    { key: 'sports', label: 'Indoor Sports', icon: 'trophy' }
  ],
  lifestyle: [
    { key: 'clubhouse', label: 'Clubhouse', icon: 'building' },
    { key: 'banquet', label: 'Banquet Hall', icon: 'users' },
    { key: 'theatre', label: 'Mini Theatre', icon: 'film' },
    { key: 'library', label: 'Library/Lounge', icon: 'book' },
    { key: 'workspaces', label: 'Co-working Spaces', icon: 'laptop' },
    { key: 'creche', label: 'Creche/Daycare', icon: 'baby' },
    { key: 'petPark', label: 'Pet Park', icon: 'bone' }
  ],
  convenience: [
    { key: 'concierge', label: 'Concierge Service', icon: 'bell' },
    { key: 'valet', label: 'Valet Parking', icon: 'car' },
    { key: 'evCharging', label: 'EV Charging', icon: 'zap' },
    { key: 'grocery', label: 'Grocery/Convenience Store', icon: 'shopping-bag' },
    { key: 'laundry', label: 'Laundry Service', icon: 'shirt' },
    { key: 'housekeeping', label: 'Housekeeping On-Demand', icon: 'sparkles' }
  ],
  security: [
    { key: 'cctv', label: '24/7 CCTV Surveillance', icon: 'camera' },
    { key: 'biometric', label: 'Biometric Access', icon: 'fingerprint' },
    { key: 'intercom', label: 'Video Intercom', icon: 'monitor' },
    { key: 'fireSafety', label: 'Fire Fighting System', icon: 'shield' },
    { key: 'earthquake', label: 'Earthquake Resistant', icon: 'alert-triangle' },
    { key: 'guardPatrol', label: 'Security Patrol', icon: 'shield-check' }
  ],
  sustainability: [
    { key: 'solar', label: 'Solar Power', icon: 'sun' },
    { key: 'rainwater', label: 'Rainwater Harvesting', icon: 'droplet' },
    { key: 'sewage', label: 'STP/Waste Management', icon: 'recycle' },
    { key: 'greenCover', label: 'Landscaped Gardens', icon: 'trees' },
    { key: 'leed', label: 'LEED/IGBC Certified', icon: 'award' }
  ],
  smartHome: [
    { key: 'homeAutomation', label: 'Home Automation', icon: 'cpu' },
    { key: 'smartLocks', label: 'Smart Locks', icon: 'lock' },
    { key: 'climateControl', label: 'Climate Control', icon: 'thermometer' },
    { key: 'voiceControl', label: 'Voice Assistants', icon: 'mic' },
    { key: 'energyMonitor', label: 'Energy Monitoring', icon: 'bar-chart' }
  // ===== DELHI NCR - ULTRA LUXURY =====
  {
    id: 'prop-002',
    slug: 'the-42-kolkata-premium',
    title: 'The 42',
    subtitle: 'Chowringhee - Kolkata\'s Tallest Residential',
    propertyType: 'apartment',
    status: 'readyToMove',
    price: 185000000,
    priceType: 'sale',
    pricePerSqft: 42000,
    currency: 'INR',
    location: {
      address: '42B, Jawaharlal Nehru Road, Chowringhee',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700071',
      microMarket: 'Central Kolkata',
      latitude: 22.5543,
      longitude: 88.3512,
      landmarks: ['Victoria Memorial (300m)', 'Maidan Metro (200m)', 'Park Street (1km)']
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
      yearBuilt: 2022,
      possessionStatus: 'immediate',
      reraNumber: 'HIRA/P/KOL/2021/000123',
      facing: 'East (Maidan View)',
      view: 'Panoramic Maidan & Victoria Memorial'
    },
    developer: {
      name: 'Mani Group + Alcove Realty',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.8,
      projectsDelivered: 12,
      established: 1995
    },
    project: {
      name: 'The 42',
      totalTowers: 1,
      totalUnits: 56,
      occupancyRate: 98
    },
    features: [
      'Triple-height living room', 'Private pool on balcony',
      'Home theatre', 'Automated curtains', 'Italian marble',
      'Modular kitchen (Häcker)', 'VRV air conditioning',
      '3-side open', 'Servant room', 'Powder room'
    ],
    amenities: ['pool', 'gym', 'spa', 'clubhouse', 'banquet', 'theatre', 'concierge', 'valet', 'evCharging', 'cctv', 'biometric', 'fireSafety', 'solar', 'rainwater', 'greenCover', 'homeAutomation'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600607687920-74b5e9b4a5b5?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ],
      virtualTourUrl: 'https://my.matterport.com/show/?m=sample-tour-2'
    },
    tags: ['luxury', 'landmark', 'readyToMove', 'high-rise', 'investment'],
    inquiryCount: 32,
    viewCount: 892,
    favoritesCount: 56,
    isFeatured: true,
    commission: 1.5,
    maintenanceCharges: 35000,
    propertyTax: 800000,
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-11-18T11:20:00Z'
  },
  {
    id: 'prop-003',
    slug: 'dlf-camellias-gurgaon-golf-course-road',
    title: 'DLF The Camellias',
    subtitle: 'Golf Course Road - Gurugram\'s Most Coveted Address',
    propertyType: 'apartment',
    status: 'readyToMove',
    price: 320000000,
    priceType: 'sale',
    pricePerSqft: 78000,
    currency: 'INR',
    location: {
      address: 'Sector 42, Golf Course Road',
      city: 'Gurgaon',
      state: 'Haryana',
      pincode: '122002',
      microMarket: 'Golf Course Road',
      latitude: 28.4595,
      longitude: 77.0266,
      landmarks: ['DLF Cyber City (3km)', 'Medanta Hospital (2km)', 'IGI Airport (12km)']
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
      yearBuilt: 2021,
      possessionStatus: 'immediate',
      reraNumber: 'RC/REP/HARERA/GGM/345/2020',
      facing: 'North (Golf Course View)',
      view: 'DLF Golf & Country Club + Aravalli Hills'
    },
    developer: {
      name: 'DLF Limited',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.7,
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
      'Private lift lobby', 'Temperature-controlled wine storage',
      'Smart home (Lutron)', 'Expansive balconies', 'Italian marble',
      'Gaggenau kitchen', 'VRV AC', 'Walk-in closets',
      'Servant quarters', 'Driver room', 'Powder room'
    ],
    amenities: ['pool', 'gym', 'spa', 'clubhouse', 'banquet', 'concierge', 'valet', 'evCharging', 'cctv', 'biometric', 'fireSafety', 'earthquake', 'solar', 'rainwater', 'greenCover', 'homeAutomation', 'smartLocks', 'climateControl'],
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
      virtualTourUrl: 'https://my.matterport.com/show/?m=sample-tour-3'
    },
    tags: ['luxury', 'golf-facing', 'readyToMove', 'ultra-premium', 'investment', 'nri-favorite'],
    inquiryCount: 58,
    viewCount: 2100,
    favoritesCount: 134,
    isFeatured: true,
    isExclusive: true,
    commission: 1.0,
    maintenanceCharges: 42000,
    propertyTax: 1000000,
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-11-22T09:15:00Z'
  }
];

export const ALL_AMENITIES = Object.values(AMENITIES_CATEGORIES).flat();

// ============================================
// LOCATIONS (Major Indian Cities & Micro-markets)
// ============================================
export const CITIES = {
  mumbai: {
    name: 'Mumbai',
    state: 'Maharashtra',
    microMarkets: [
      'South Mumbai', 'Bandra-Khar', 'Juhu-Vile Parle', 'Andheri', 'Powai',
      'Goregaon-Malad', 'Borivali-Dahisar', 'Chembur', 'Wadala', 'Lower Parel',
      'Worli', 'Mahalaxmi', 'Prabhadevi', 'Dadar', 'Matunga', 'Sion',
      'BKC', 'Ghatkopar', 'Mulund', 'Thane', 'Navi Mumbai'
    ]
  },
  delhi: {
    name: 'Delhi NCR',
    state: 'Delhi',
    microMarkets: [
      'South Delhi', 'Central Delhi', 'West Delhi', 'East Delhi', 'North Delhi',
      'Gurgaon', 'Noida', 'Greater Noida', 'Faridabad', 'Ghaziabad',
      'Dwarka', 'Aerocity', 'New Friends Colony', 'Vasant Kunj', 'Saket',
      'Defence Colony', 'Greater Kailash', 'Hauz Khas', 'Green Park', 'Nehru Place'
    ]
  },
  bangalore: {
    name: 'Bengaluru',
    state: 'Karnataka',
    microMarkets: [
      'Whitefield', 'Sarjapur', 'Electronic City', 'Koramangala', 'Indiranagar',
      'HSR Layout', 'Bellandur', 'Marathahalli', 'Hebbal', 'Yelahanka',
      'Devanahalli', 'North Bangalore', 'South Bangalore', 'East Bangalore',
      'West Bangalore', 'CBD', 'Jayanagar', 'JP Nagar', 'BTM Layout', 'Bannerghatta'
    ]
  },
  hyderabad: {
    name: 'Hyderabad',
    state: 'Telangana',
    microMarkets: [
      'Gachibowli', 'Hitech City', 'Kondapur', 'Madhapur', 'Jubilee Hills',
      'Banjara Hills', 'Kokapet', 'Narsingi', 'Tellapur', 'Kollur',
      'Manikonda', 'Puppalaguda', 'Financial District', 'Uppal', 'LB Nagar',
      'Kompally', 'Suchitra', 'Bachupally', 'Miyapur', 'Kukatpally'
    ]
  },
  pune: {
    name: 'Pune',
    state: 'Maharashtra',
    microMarkets: [
      'Koregaon Park', 'Kalyani Nagar', 'Viman Nagar', 'Kharadi', 'Wagholi',
      'Hinjewadi', 'Baner', 'Balewadi', 'Aundh', 'Pashan',
      'Bavdhan', 'Kothrud', 'Shivajinagar', 'Camp', 'Wanowrie',
      'Undri', 'NIBM', 'Hadapsar', 'Mundhwa', 'Keshav Nagar'
    ]
  },
  chennai: {
    name: 'Chennai',
    state: 'Tamil Nadu',
    microMarkets: [
      'Adyar', 'Besant Nagar', 'Thiruvanmiyur', 'OMR', 'ECR',
      'Anna Nagar', 'Nungambakkam', 'T. Nagar', 'Alwarpet', 'RA Puram',
      'Perungudi', 'Sholinganallur', 'Navallur', 'Siruseri', 'Kelambakkam',
      'Porur', 'Mogappair', 'Ambattur', 'Avadi', 'Tambaram'
    ]
  }
};

// ============================================
// SAMPLE LUXURY PROPERTIES DATA
// ============================================
export const SAMPLE_PROPERTIES = [
  // ===== MUMBAI - ULTRA LUXURY =====
  {
    id: 'prop-001',
    slug: 'oceanic-imperia-worli-sea-face',
    title: 'Oceanic Imperia',
    subtitle: 'Worli Sea Face - Mumbai\'s Crown Jewel',
    propertyType: 'penthouse',
    status: 'readyToMove',
    price: 450000000,
    priceType: 'sale',
    pricePerSqft: 85000,
    currency: 'INR',
    location: {
      address: 'Worli Sea Face, Dr. Annie Besant Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400018',
      microMarket: 'Worli',
      latitude: 19.0176,
      longitude: 72.8138,
      landmarks: ['Band-Worli Sea Link (500m)', 'Phoenix Mills (1.2km)', 'Domestic Airport (8km)']
    },
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      balconies: 3,
      sqft: 5280,
      carpetArea: 4200,
      floors: 1,
      totalFloors: 42,
      unitFloor: 41,
      parking: 4,
      yearBuilt: 2023,
      possessionStatus: 'immediate',
      reraNumber: 'P51900012345',
      facing: 'West (Sea Facing)',
      view: '180° Unobstructed Arabian Sea + Bandra-Worli Sea Link'
    },
    developer: {
      name: 'Lodha Group',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
      rating: 4.9,
      projectsDelivered: 45,
      established: 1980
    },
    project: {
      name: 'Lodha Seamont',
      totalTowers: 2,
      totalUnits: 180,
      occupancyRate: 95
    },
    features: [
      'Private elevator lobby', 'Temperature-controlled wine cellar',
      'Home automation (Control4)', 'Private terrace with jacuzzi',
      'Smart glass windows', 'Italian marble flooring',
      'Gaggenau/Miele appliances', 'Walk-in wardrobes (3)',
      'Servant quarters', 'Driver room'
    ],
    amenities: ['pool', 'gym', 'spa', 'clubhouse', 'concierge', 'valet', 'cctv', 'biometric', 'fireSafety', 'solar', 'homeAutomation', 'smartLocks'],
    images: {
      hero: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90',
      gallery: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
        'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=90'
      ],
      floorPlans: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
      ],
      virtualTourUrl: 'https://my.matterport.com/show/?m=sample-tour-1',
      droneVideoUrl: 'https://player.vimeo.com/video/123456789'
    },
    tags: ['luxury', 'sea-facing', 'readyToMove', 'ultra-premium', 'investment'],
    inquiryCount: 47,
    viewCount: 1234,
    favoritesCount: 89,
    isFeatured: true,
    isExclusive: true,
    commission: 1.5,
    maintenanceCharges: 45000,
    propertyTax: 1200000,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-11-20T14:30:00Z'
  }
];