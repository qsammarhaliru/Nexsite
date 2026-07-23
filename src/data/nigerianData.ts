import { Material, SupplierStorefront, SupplierProduct, DailyPricePoint, RFQ, UserProfile } from '../types';

export const NIGERIAN_STATES = [
  'Lagos',
  'Abuja (FCT)',
  'Rivers',
  'Kano',
  'Oyo',
  'Enugu',
  'Kaduna',
  'Edo',
  'Ogun',
  'Anambra',
  'Delta',
  'Akwa Ibom',
  'Ondo',
  'Imo',
  'Plateau',
  'Borno',
  'Kwara',
  'Kogi',
  'Benue',
  'Sokoto'
];

export const STATE_LGAS: Record<string, string[]> = {
  'Lagos': ['Ikeja', 'Lagos Island', 'Eti-Osa (Lekki/VI)', 'Ikorodu', 'Alimosho', 'Oshodi-Isolo', 'Surulere', 'Amuwo-Odofin', 'Epe', 'Badagry'],
  'Abuja (FCT)': ['Abuja Municipal (AMAC)', 'Gwagwalada', 'Kuje', 'Bwari', 'Kwali', 'Abaji'],
  'Rivers': ['Port Harcourt', 'Obio-Akpor', 'Eleme', 'Oyigbo', 'Ikwerre', 'Bonny'],
  'Kano': ['Kano Municipal', 'Fagge', 'Dala', 'Nasarawa', 'Gwale', 'Tarauni'],
  'Oyo': ['Ibadan North', 'Ibadan Southwest', 'Ibadan Southeast', 'Ogbomoso North', 'Oyo East'],
  'Enugu': ['Enugu North', 'Enugu South', 'Nsukka', 'Udi'],
  'Kaduna': ['Kaduna North', 'Kaduna South', 'Zaria', 'Chikun'],
  'Edo': ['Oredo (Benin City)', 'Egor', 'Ikpoba-Okha', 'Esan West'],
  'Ogun': ['Abeokuta South', 'Ifo', 'Odeda', 'Sagamu', 'Ado-Odo/Ota'],
  'Anambra': ['Awka South', 'Onitsha North', 'Nnewi North', 'Onitsha South']
};

export const CATEGORIES = [
  'Cement & Binding Materials',
  'Reinforcing Steel & Metals',
  'Aggregates & Sand',
  'Blocks & Masonry',
  'Roofing & Cladding',
  'Plumbing & Piping',
  'Electrical & Wiring',
  'Timber & Formwork',
  'Paints & Finishes',
  'Tiles & Flooring',
  'Waterproofing & Chemicals'
];

export const POPULAR_BRANDS = [
  'Dangote Cement',
  'BUA Cement',
  'Lafarge Elephant',
  'KAM Steel',
  'Tiger TMT',
  'SupaSteel',
  'Coleman Cables',
  'Cutix Cables',
  'Tower Aluminum',
  'Nigerite',
  'Dulux Nigeria',
  'Meyer Paints',
  'Royal Ceramics',
  'Gyproc POP'
];

export const INITIAL_MATERIALS: Material[] = [
  {
    id: 'mat-001',
    name: 'Ordinary Portland Cement (42.5N)',
    category: 'Cement & Binding Materials',
    unit: '50kg Bag',
    specification: 'NIS 444:2014 CEM I 42.5N / BS EN 197-1',
    standardPriceNaira: 8900,
    priceRange: { min: 8200, max: 9600 },
    popularBrands: ['Dangote Cement', 'BUA Cement', 'Lafarge Elephant'],
    description: 'High performance structural grade portland cement ideal for multi-storey frame structures, precast concrete, and heavy foundations.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 42,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: 1.8
  },
  {
    id: 'mat-002',
    name: 'High Yield TMT Steel Reinforcement Bar (12mm)',
    category: 'Reinforcing Steel & Metals',
    unit: 'Tonne (approx. 93 lengths)',
    specification: 'BS 4449 Grade 500B / NIS 117 Tensile Grade',
    standardPriceNaira: 1280000,
    priceRange: { min: 1220000, max: 1350000 },
    popularBrands: ['KAM Steel', 'Tiger TMT', 'SupaSteel'],
    description: 'Thermo-Mechanically Treated high tensile ribbed steel bar engineered for earthquake resilience and high strength concrete reinforcement.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 28,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: -0.9
  },
  {
    id: 'mat-003',
    name: 'High Yield TMT Steel Reinforcement Bar (16mm)',
    category: 'Reinforcing Steel & Metals',
    unit: 'Tonne (approx. 52 lengths)',
    specification: 'BS 4449 Grade 500B Ribbed Bar',
    standardPriceNaira: 1285000,
    priceRange: { min: 1230000, max: 1360000 },
    popularBrands: ['KAM Steel', 'Tiger TMT', 'SupaSteel'],
    description: '16mm High yield steel reinforcement bar used for heavy structural columns, main beams, and deep pile foundations.',
    image: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 31,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: -0.5
  },
  {
    id: 'mat-004',
    name: 'Washed Sharp Sand (20-Tonne Tipper)',
    category: 'Aggregates & Sand',
    unit: '20-Tonne Tipper Load (13.3 m³)',
    specification: 'Clean river washed sand free from silt and organic clay',
    standardPriceNaira: 78000,
    priceRange: { min: 68000, max: 88000 },
    popularBrands: ['Direct Quarry', 'Lekki Dredging', 'River Niger Dredgers'],
    description: 'Silt-free coarse sharp sand ideal for high-strength concrete mix, slab casting, and columns.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 19,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: 2.1
  },
  {
    id: 'mat-005',
    name: 'Crushed Granite Aggregates (3/4 inch / 20mm)',
    category: 'Aggregates & Sand',
    unit: '20-Tonne Tipper Load',
    specification: 'Mechanically crushed hard granite rock (19mm - 20mm uniform particle size)',
    standardPriceNaira: 220000,
    priceRange: { min: 195000, max: 245000 },
    popularBrands: ['RCC Quarry', 'Setraco Quarry', 'Abeokuta Granite Works'],
    description: 'Clean crushed granite stone with excellent compressive resistance for columns, lintels, suspend slabs, and road bases.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 22,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: 0.0
  },
  {
    id: 'mat-006',
    name: 'Vibrated Hollow Concrete Blocks (9-inch)',
    category: 'Blocks & Masonry',
    unit: 'Unit Block (450mm x 225mm x 225mm)',
    specification: 'Vibrated machine pressed, minimum 3.5 N/mm² compressive strength',
    standardPriceNaira: 620,
    priceRange: { min: 550, max: 700 },
    popularBrands: ['Standard Block Industry', 'Lekki Block Factory', 'Kano Precast'],
    description: 'Machine-vibrated 9-inch load bearing hollow sand-cement block suitable for perimeter walls and external building envelopes.',
    image: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 38,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: 1.2
  },
  {
    id: 'mat-007',
    name: 'Long Span Aluminium Roofing Sheet (0.55mm Step Tile)',
    category: 'Roofing & Cladding',
    unit: 'Square Metre (m²)',
    specification: '0.55mm gauge prepainted oven-baked aluminium step tile sheet',
    standardPriceNaira: 5400,
    priceRange: { min: 4800, max: 6200 },
    popularBrands: ['Tower Aluminum', 'First Aluminum', 'Midwest Aluminum'],
    description: 'Corrosion resistant gauge 0.55mm oven-baked step tile roofing profile with 25-year structural paint coating guarantee.',
    image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 16,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: -1.2
  },
  {
    id: 'mat-008',
    name: 'Marine Plywood Sheet (18mm Waterproof)',
    category: 'Timber & Formwork',
    unit: 'Sheet (8ft x 4ft / 2.44m x 1.22m)',
    specification: '18mm Film Faced Phenolic Glue Waterproof Marine Plywood',
    standardPriceNaira: 21500,
    priceRange: { min: 18500, max: 24500 },
    popularBrands: ['AT&P Sapele', 'IndoMarine', 'EuroPlywood'],
    description: 'High re-use phenolic film-faced formwork plywood engineered for fair-faced concrete soffit casting and column shutters.',
    image: 'https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 25,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: 0.8
  },
  {
    id: 'mat-009',
    name: 'Single Core Pure Copper Electric Cable (2.5mm²)',
    category: 'Electrical & Wiring',
    unit: '100 Metre Roll',
    specification: 'NIS ISO 9001 Certified 100% Flame Retardant Copper Conductor',
    standardPriceNaira: 48500,
    priceRange: { min: 42000, max: 54000 },
    popularBrands: ['Coleman Cables', 'Cutix Cables', 'Kabelmetal'],
    description: 'Full gauge 2.5mm² pure copper electrical cable for socket outlet power ring circuits in residential and commercial developments.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 29,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: 2.5
  },
  {
    id: 'mat-010',
    name: 'Glazed Porcelain Floor Tiles (60cm x 60cm)',
    category: 'Tiles & Flooring',
    unit: 'Box (1.44 m² / 4 pieces)',
    specification: '600x600mm Double Loading Polished Porcelain Floor Tile',
    standardPriceNaira: 12500,
    priceRange: { min: 9800, max: 16000 },
    popularBrands: ['Royal Ceramics', 'Time Ceramics', 'Golden Crown'],
    description: 'Stain resistant polished porcelain tile designed for heavy foot-traffic indoor living areas and office lobbies.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
    verifiedSupplierCount: 20,
    lastUpdated: '2026-07-23',
    priceTrendPercentage: -0.3
  }
];

export const SEED_SUPPLIERS: SupplierStorefront[] = [
  {
    id: 'sup-001',
    userId: 'usr-sup-01',
    companyName: 'Lekki Mega Build Supplies Ltd',
    logo: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Lagos Premier Wholesale Cement, Steel & Aggregate Depot',
    contactEmail: 'sales@lekkimegabuild.ng',
    contactPhone: '+234 803 123 4567',
    whatsapp: '+234 803 123 4567',
    state: 'Lagos',
    lga: 'Eti-Osa (Lekki/VI)',
    address: 'Plot 14, Commercial Avenue, Lekki Phase 1, Lagos',
    verificationStatus: 'Gold Verified',
    rating: 4.9,
    reviewCount: 84,
    businessHours: 'Mon - Sat: 7:30 AM - 6:00 PM',
    cacNumber: 'RC-1482930',
    yearEstablished: 2012,
    deliveryCoverage: ['Lagos', 'Ogun', 'Oyo']
  },
  {
    id: 'sup-002',
    userId: 'usr-sup-02',
    companyName: 'Maitama Structural Materials Hub',
    logo: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    tagline: 'FCT Major Steel, TMT Rebar & Cement Distribution Yard',
    contactEmail: 'orders@maitamastructurals.com',
    contactPhone: '+234 802 987 6543',
    whatsapp: '+234 802 987 6543',
    state: 'Abuja (FCT)',
    lga: 'Abuja Municipal (AMAC)',
    address: 'Plot 402 Cadastral Zone B06, Mabushi, Abuja FCT',
    verificationStatus: 'Gold Verified',
    rating: 4.8,
    reviewCount: 62,
    businessHours: 'Mon - Sat: 8:00 AM - 5:30 PM',
    cacNumber: 'RC-2019482',
    yearEstablished: 2015,
    deliveryCoverage: ['Abuja (FCT)', 'Kaduna', 'Kogi', 'Nasarawa', 'Plateau']
  },
  {
    id: 'sup-003',
    userId: 'usr-sup-03',
    companyName: 'Kano Central Steel & Hardware Ltd',
    logo: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Direct Factory Distributor for BUA, Dangote & KAM Steel Northern Nigeria',
    contactEmail: 'info@kanosteel.ng',
    contactPhone: '+234 806 555 1212',
    whatsapp: '+234 806 555 1212',
    state: 'Kano',
    lga: 'Fagge',
    address: 'No. 88 Ibrahim Taiwo Road, Fagge, Kano State',
    verificationStatus: 'Verified',
    rating: 4.7,
    reviewCount: 45,
    businessHours: 'Mon - Sun: 8:00 AM - 6:00 PM',
    cacNumber: 'RC-998231',
    yearEstablished: 2008,
    deliveryCoverage: ['Kano', 'Kaduna', 'Jigawa', 'Katsina', 'Sokoto']
  },
  {
    id: 'sup-004',
    userId: 'usr-sup-04',
    companyName: 'Port Harcourt Dredging & Aggregates Co.',
    logo: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Niger Delta Premier Marine Sand, Granite and Piling Supplies',
    contactEmail: 'supply@phdredging.com',
    contactPhone: '+234 803 777 8899',
    state: 'Rivers',
    lga: 'Port Harcourt',
    address: 'Trans Amadi Industrial Layout, Port Harcourt, Rivers State',
    verificationStatus: 'Verified',
    rating: 4.6,
    reviewCount: 39,
    businessHours: 'Mon - Fri: 7:00 AM - 5:00 PM',
    cacNumber: 'RC-1102938',
    yearEstablished: 2011,
    deliveryCoverage: ['Rivers', 'Delta', 'Akwa Ibom', 'Bayelsa']
  }
];

export const SEED_SUPPLIER_PRODUCTS: SupplierProduct[] = [
  // Lekki Mega Build Supplies
  {
    id: 'sp-001',
    supplierId: 'sup-001',
    materialId: 'mat-001',
    materialName: 'Ordinary Portland Cement (42.5N)',
    category: 'Cement & Binding Materials',
    brand: 'Dangote Cement',
    priceNaira: 8750,
    unit: '50kg Bag',
    stockStatus: 'In Stock',
    deliveryTime: 'Same Day Delivery in Lagos',
    minOrderQuantity: 100,
    notes: 'Free site offloading for orders above 300 bags within Lekki & Ikoyi.',
    lastPriceUpdate: '2026-07-23'
  },
  {
    id: 'sp-002',
    supplierId: 'sup-001',
    materialId: 'mat-002',
    materialName: 'High Yield TMT Steel Reinforcement Bar (12mm)',
    category: 'Reinforcing Steel & Metals',
    brand: 'KAM Steel',
    priceNaira: 1260000,
    unit: 'Tonne',
    stockStatus: 'In Stock',
    deliveryTime: '24 Hours',
    minOrderQuantity: 5,
    notes: 'Certified mill test certificates provided with invoice.',
    lastPriceUpdate: '2026-07-22'
  },
  {
    id: 'sp-003',
    supplierId: 'sup-001',
    materialId: 'mat-004',
    materialName: 'Washed Sharp Sand (20-Tonne Tipper)',
    category: 'Aggregates & Sand',
    brand: 'Lekki Dredging',
    priceNaira: 76000,
    unit: '20-Tonne Tipper Load',
    stockStatus: 'In Stock',
    deliveryTime: 'Same Day Delivery',
    minOrderQuantity: 1,
    notes: 'Direct from Lekki Lagoon dredging site. Silt content under 1.5%.',
    lastPriceUpdate: '2026-07-23'
  },

  // Maitama Structural Materials Hub
  {
    id: 'sp-004',
    supplierId: 'sup-002',
    materialId: 'mat-001',
    materialName: 'Ordinary Portland Cement (42.5N)',
    category: 'Cement & Binding Materials',
    brand: 'BUA Cement',
    priceNaira: 8600,
    unit: '50kg Bag',
    stockStatus: 'In Stock',
    deliveryTime: '24 Hours in FCT',
    minOrderQuantity: 200,
    notes: 'Direct truck dispatch from Sokoto BUA factory yard.',
    lastPriceUpdate: '2026-07-23'
  },
  {
    id: 'sp-005',
    supplierId: 'sup-002',
    materialId: 'mat-002',
    materialName: 'High Yield TMT Steel Reinforcement Bar (12mm)',
    category: 'Reinforcing Steel & Metals',
    brand: 'Tiger TMT',
    priceNaira: 1270000,
    unit: 'Tonne',
    stockStatus: 'In Stock',
    deliveryTime: '24-48 Hours',
    minOrderQuantity: 10,
    notes: 'Full weight guaranteed at Mabushi weighbridge.',
    lastPriceUpdate: '2026-07-21'
  },
  {
    id: 'sp-006',
    supplierId: 'sup-002',
    materialId: 'mat-009',
    materialName: 'Single Core Pure Copper Electric Cable (2.5mm²)',
    category: 'Electrical & Wiring',
    brand: 'Coleman Cables',
    priceNaira: 47500,
    unit: '100 Metre Roll',
    stockStatus: 'In Stock',
    deliveryTime: 'Same Day',
    minOrderQuantity: 10,
    lastPriceUpdate: '2026-07-23'
  },

  // Kano Central Steel
  {
    id: 'sp-007',
    supplierId: 'sup-003',
    materialId: 'mat-001',
    materialName: 'Ordinary Portland Cement (42.5N)',
    category: 'Cement & Binding Materials',
    brand: 'BUA Cement',
    priceNaira: 8300,
    unit: '50kg Bag',
    stockStatus: 'In Stock',
    deliveryTime: 'Same Day in Kano',
    minOrderQuantity: 300,
    notes: 'Wholesale trailer-load discount available (900 bags).',
    lastPriceUpdate: '2026-07-23'
  },
  {
    id: 'sp-008',
    supplierId: 'sup-003',
    materialId: 'mat-003',
    materialName: 'High Yield TMT Steel Reinforcement Bar (16mm)',
    category: 'Reinforcing Steel & Metals',
    brand: 'SupaSteel',
    priceNaira: 1240000,
    unit: 'Tonne',
    stockStatus: 'In Stock',
    deliveryTime: '24 Hours',
    minOrderQuantity: 10,
    lastPriceUpdate: '2026-07-22'
  }
];

export const SEED_PRICE_POINTS: DailyPricePoint[] = [
  { id: 'pp-1', materialId: 'mat-001', materialName: 'Cement (50kg)', state: 'Lagos', avgPrice: 8900, minPrice: 8500, maxPrice: 9400, date: '2026-07-23' },
  { id: 'pp-2', materialId: 'mat-001', materialName: 'Cement (50kg)', state: 'Abuja (FCT)', avgPrice: 8850, minPrice: 8450, maxPrice: 9300, date: '2026-07-23' },
  { id: 'pp-3', materialId: 'mat-001', materialName: 'Cement (50kg)', state: 'Kano', avgPrice: 8350, minPrice: 8200, maxPrice: 8800, date: '2026-07-23' },
  { id: 'pp-4', materialId: 'mat-001', materialName: 'Cement (50kg)', state: 'Rivers', avgPrice: 9200, minPrice: 8800, maxPrice: 9600, date: '2026-07-23' },

  { id: 'pp-5', materialId: 'mat-002', materialName: 'TMT Steel 12mm (Tonne)', state: 'Lagos', avgPrice: 1265000, minPrice: 1220000, maxPrice: 1320000, date: '2026-07-23' },
  { id: 'pp-6', materialId: 'mat-002', materialName: 'TMT Steel 12mm (Tonne)', state: 'Abuja (FCT)', avgPrice: 1280000, minPrice: 1240000, maxPrice: 1340000, date: '2026-07-23' },
  { id: 'pp-7', materialId: 'mat-002', materialName: 'TMT Steel 12mm (Tonne)', state: 'Kano', avgPrice: 1245000, minPrice: 1210000, maxPrice: 1300000, date: '2026-07-23' },

  { id: 'pp-8', materialId: 'mat-004', materialName: 'Sharp Sand (20T)', state: 'Lagos', avgPrice: 78000, minPrice: 70000, maxPrice: 88000, date: '2026-07-23' },
  { id: 'pp-9', materialId: 'mat-004', materialName: 'Sharp Sand (20T)', state: 'Abuja (FCT)', avgPrice: 85000, minPrice: 78000, maxPrice: 95000, date: '2026-07-23' }
];

export const SEED_RFQS: RFQ[] = [
  {
    id: 'rfq-101',
    rfqNumber: 'BI-RFQ-2026-089',
    userId: 'usr-qs-01',
    userName: 'QS Arc. Babatunde Adebayo FNIQS',
    userRole: 'Quantity Surveyor',
    userPhone: '+234 803 444 5566',
    projectTitle: 'Construction of 4-Storey Commercial Complex in Victoria Island',
    deliveryState: 'Lagos',
    deliveryLGA: 'Eti-Osa (Lekki/VI)',
    deliveryAddress: 'Plot 882 Adetokunbo Ademola Street, Victoria Island, Lagos',
    items: [
      { materialId: 'mat-001', materialName: 'Ordinary Portland Cement (42.5N)', quantity: 1200, unit: '50kg Bag', specNotes: 'Dangote or BUA 42.5N Structural Grade' },
      { materialId: 'mat-002', materialName: 'High Yield TMT Steel Reinforcement Bar (12mm)', quantity: 25, unit: 'Tonne', specNotes: 'KAM or Tiger TMT Grade 500B with test certs' },
      { materialId: 'mat-003', materialName: 'High Yield TMT Steel Reinforcement Bar (16mm)', quantity: 40, unit: 'Tonne', specNotes: 'Ribbed TMT Steel' },
      { materialId: 'mat-005', materialName: 'Crushed Granite Aggregates (3/4 inch / 20mm)', quantity: 12, unit: '20-Tonne Tipper Load', specNotes: 'Clean unwashed 3/4 inch granite' }
    ],
    status: 'Quotes Received',
    responses: [
      {
        id: 'qres-1',
        supplierId: 'sup-001',
        supplierName: 'Lekki Mega Build Supplies Ltd',
        supplierLogo: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=200&q=80',
        supplierPhone: '+234 803 123 4567',
        supplierState: 'Lagos',
        unitPrices: [
          { materialId: 'mat-001', price: 8700 },
          { materialId: 'mat-002', price: 1255000 },
          { materialId: 'mat-003', price: 1260000 },
          { materialId: 'mat-005', price: 215000 }
        ],
        deliveryFeeNaira: 150000,
        totalNaira: 114880000,
        validUntil: '2026-08-05',
        deliveryDays: 2,
        terms: '50% advance deposit upon order, balance prior to final site offloading. Price locked for 14 days.',
        status: 'Pending',
        createdAt: '2026-07-22'
      }
    ],
    createdAt: '2026-07-21',
    deadlineDate: '2026-07-30'
  }
];

export const DEMO_PRESET_USERS: UserProfile[] = [
  {
    uid: 'demo-qs-1',
    email: 'babatunde.qs@buildintel.ng',
    fullName: 'QS Babatunde Adebayo FNIQS',
    role: 'Quantity Surveyor',
    phone: '+234 803 444 5566',
    companyName: 'Apex Cost Consultants Ltd',
    niqsRegNo: 'NIQS/FE/2014/1082',
    state: 'Lagos',
    lga: 'Eti-Osa (Lekki/VI)',
    verificationStatus: 'Gold Verified',
    bio: 'Fellow of the Nigerian Institute of Quantity Surveyors (FNIQS) with 18 years in commercial construction cost auditing.',
    createdAt: '2025-01-10'
  },
  {
    uid: 'demo-sup-1',
    email: 'sales@lekkimegabuild.ng',
    fullName: 'Alhaji Engr. Ibrahim Danlami',
    role: 'Supplier',
    phone: '+234 803 123 4567',
    companyName: 'Lekki Mega Build Supplies Ltd',
    cacNumber: 'RC-1482930',
    state: 'Lagos',
    lga: 'Eti-Osa (Lekki/VI)',
    verificationStatus: 'Gold Verified',
    bio: 'Authorized major distributor for Dangote Cement, BUA, KAM Steel, and Lekki Dredging in Lagos State.',
    createdAt: '2024-11-15'
  },
  {
    uid: 'demo-con-1',
    email: 'm.okonkwo@julius-struct.ng',
    fullName: 'Engr. Michael Okonkwo MNSE',
    role: 'Contractor',
    phone: '+234 802 888 9900',
    companyName: 'Heritage Infrastructure & Structural Engineering',
    corenRegNo: 'COREN/R/18294',
    state: 'Abuja (FCT)',
    lga: 'Abuja Municipal (AMAC)',
    verificationStatus: 'Verified',
    bio: 'Civil Infrastructure and Building Contractor specializing in residential estates and road construction.',
    createdAt: '2025-03-01'
  },
  {
    uid: 'demo-adm-1',
    email: 'admin@buildintel.ng',
    fullName: 'BuildIntel Super Admin',
    role: 'Administrator',
    phone: '+234 800 BUILDINTEL',
    companyName: 'BuildIntel Technologies Ltd',
    state: 'Lagos',
    lga: 'Ikeja',
    verificationStatus: 'Gold Verified',
    bio: 'Platform Administrator managing verified suppliers, material standards, and market price audits.',
    createdAt: '2024-01-01'
  }
];
