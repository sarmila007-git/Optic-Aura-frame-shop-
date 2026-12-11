export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export const PRODUCT_TYPES = [
  'All',
  'Normal Glass Frames',
  'Sunglasses',
  'Contact Lenses',
  'Coolers'
];

export const COLORS = ['All', 'Tortoiseshell', 'Gold', 'Silver', 'Clear', 'Olive', 'Obsidian', 'Amber'];
export const SHAPES = ['All', 'Rectangular', 'Round', 'Square', 'Wayfarer', 'Aviator', 'Cat-Eye', 'Oval'];
export const MODELS = ['All', 'Atelier', 'Titanium', 'Studio', 'Eco', 'Active', 'OpticPro'];
export const LENS_MATERIALS = ['All', 'Standard Plastic', 'Polycarbonate', 'Trivex', 'Glass'];
export const FRAME_MATERIALS = ['All', 'Full-rim frames', 'Semi-rim frames', 'Common add-on coating'];

export const PRESET_AVATARS = [
  { id: 'av1', label: 'Classic', bg: '#1a1917', text: '#faf8f5', initials: 'OA' },
  { id: 'av2', label: 'Gold', bg: '#b58338', text: '#ffffff', initials: 'VIP' },
  { id: 'av3', label: 'Sage', bg: '#25684e', text: '#ffffff', initials: 'RX' },
  { id: 'av4', label: 'Slate', bg: '#3b4252', text: '#eceff4', initials: 'IN' }
];

export const FRAMES = [
  {
    id: 'aurelia-tortoise',
    name: 'Aurelia Classic',
    model: 'Atelier',
    productType: 'Normal Glass Frames',
    shape: 'Rectangular',
    color: 'Tortoiseshell',
    lensMaterial: 'Polycarbonate',
    frameMaterialType: 'Full-rim frames',
    materialDetail: 'Hand-crafted Italian Mazzucchelli cellulose acetate with reinforced 5-barrel stainless steel hinges.',
    features: ['Spring-flex comfort hinges', 'Hypoallergenic acetate nose bridge', 'Scratch-resistant finish'],
    warranty: '1-Year Frame & Lens Coating Replacement Warranty',
    wornByLabel: 'Worn by Rohan K. (Oval Face Fit)',
    price: 2499,
    rating: 4.9,
    dimensions: '52-18-142 mm',
    image: '/images/frame-classic-tortoise.jpg',
    tintOverlay: 'none',
    description: 'Hand-polished rectangular tortoiseshell frame with spring hinges for all-day prescription comfort.'
  },
  {
    id: 'solis-gold-round',
    name: 'Solis Minimal',
    model: 'Titanium',
    productType: 'Normal Glass Frames',
    shape: 'Round',
    color: 'Gold',
    lensMaterial: 'Trivex',
    frameMaterialType: 'Full-rim frames',
    materialDetail: 'Ultra-lightweight Japanese Beta-Titanium wire frame (12g) with anti-corrosive gold plating.',
    features: ['Featherweight 12g chassis', 'Silicone air-cushion nose pads', 'High-index Rx compatible'],
    warranty: '2-Year Titanium Structural Warranty',
    wornByLabel: 'Worn by Ananya M. (Square Face Fit)',
    price: 3899,
    rating: 4.8,
    dimensions: '48-20-145 mm',
    image: '/images/frame-gold-round.jpg',
    tintOverlay: 'none',
    description: 'Featherlight round wire frame engineered for high-index and progressive prescriptions.'
  },
  {
    id: 'zenith-rimless',
    name: 'Zenith Air',
    model: 'Titanium',
    productType: 'Normal Glass Frames',
    shape: 'Rectangular',
    color: 'Silver',
    lensMaterial: 'Trivex',
    frameMaterialType: 'Semi-rim frames',
    materialDetail: 'Pure brushed titanium semi-rimless chassis with nylon tension suspension for minimal weight.',
    features: ['Zero peripheral obstruction', 'Tension-mount lens lock', 'Sweat-resistant temples'],
    warranty: '2-Year Frame & Hinge Warranty',
    wornByLabel: 'Worn by Vikram S. (Heart Face Fit)',
    price: 4499,
    rating: 4.8,
    dimensions: '53-18-142 mm',
    image: '/images/frame-silver-rimless.jpg',
    tintOverlay: 'none',
    description: 'Ultra-discreet semi-rimless frame weighing only 11g, custom-fitted to your lens prescription.'
  },
  {
    id: 'lumina-crystal',
    name: 'Lumina Pure',
    model: 'Studio',
    productType: 'Normal Glass Frames',
    shape: 'Square',
    color: 'Clear',
    lensMaterial: 'Standard Plastic',
    frameMaterialType: 'Common add-on coating',
    materialDetail: 'Crystal-clear bio-acetate frame paired with anti-reflective and blue-light shield coatings.',
    features: ['Crystal translucent finish', 'Blue-light filter ready', 'Ergonomic temple curve'],
    warranty: '1-Year Manufacturing Warranty',
    wornByLabel: 'Worn by Priya N. (Round Face Fit)',
    price: 1899,
    rating: 4.7,
    dimensions: '50-19-142 mm',
    image: '/images/frame-crystal-square.jpg',
    tintOverlay: 'none',
    description: 'Architectural square crystal frame that pairs effortlessly with prescription or screen-shield lenses.'
  },
  {
    id: 'verve-wayfarer',
    name: 'Verve Botanica',
    model: 'Eco',
    productType: 'Normal Glass Frames',
    shape: 'Wayfarer',
    color: 'Olive',
    lensMaterial: 'Polycarbonate',
    frameMaterialType: 'Full-rim frames',
    materialDetail: 'Sustainable plant-derived eco-acetate with matte olive finish and recessed metal core wire.',
    features: ['Eco-friendly bio-acetate', 'Impact-resistant polycarbonate', 'Balanced temple grip'],
    warranty: '1-Year Frame & Lens Warranty',
    wornByLabel: 'Worn by Karthik R. (Oval Face Fit)',
    price: 1599,
    rating: 4.7,
    dimensions: '52-18-145 mm',
    image: '/images/frame-olive-wayfarer.jpg',
    tintOverlay: 'none',
    description: 'Sustainable wayfarer-inspired frame crafted from renewable cellulose acetate.'
  },
  {
    id: 'solis-sun-aviator',
    name: 'Solis Sun Polar',
    model: 'Atelier',
    productType: 'Sunglasses',
    shape: 'Aviator',
    color: 'Gold',
    lensMaterial: 'Glass',
    frameMaterialType: 'Full-rim frames',
    materialDetail: 'Aerospace-grade gold alloy frame fitted with polarized mineral glass sun lenses.',
    features: ['100% UVA/UVB Polarized', 'Mineral glass clarity', 'Anti-glare back coating'],
    warranty: '1-Year Polarized Lens & Frame Warranty',
    wornByLabel: 'Worn by Arjun D. (Outdoor Sunlight)',
    price: 4999,
    rating: 4.9,
    dimensions: '55-16-145 mm',
    image: '/images/frame-gold-round.jpg',
    tintOverlay: 'rgba(38, 28, 12, 0.38)',
    description: 'Classic polarized sunglasses available with custom hospital prescription power.'
  },
  {
    id: 'vanguard-sun-tortoise',
    name: 'Vanguard Sun',
    model: 'Studio',
    productType: 'Sunglasses',
    shape: 'Wayfarer',
    color: 'Tortoiseshell',
    lensMaterial: 'Polycarbonate',
    frameMaterialType: 'Full-rim frames',
    materialDetail: 'Thick-cut tortoiseshell acetate sunglasses with shatterproof polarized polycarbonate lenses.',
    features: ['UV400 Polarized Tint', 'Shatterproof polycarbonate', 'Wide sun-blocking temples'],
    warranty: '1-Year Frame & Tint Warranty',
    wornByLabel: 'Worn by Meera V. (Daylight Drive)',
    price: 3299,
    rating: 4.8,
    dimensions: '54-18-145 mm',
    image: '/images/frame-classic-tortoise.jpg',
    tintOverlay: 'rgba(42, 24, 10, 0.42)',
    description: 'Bold tortoiseshell sunglasses customizable with your distance prescription.'
  },
  {
    id: 'apex-cooler-olive',
    name: 'Apex Coolers',
    model: 'Active',
    productType: 'Coolers',
    shape: 'Wayfarer',
    color: 'Olive',
    lensMaterial: 'Trivex',
    frameMaterialType: 'Common add-on coating',
    materialDetail: 'Lightweight olive acetate coolers with hydrophobic & anti-smudge gradient sun coating.',
    features: ['Cool gradient G-15 tint', 'Hydrophobic water-repellent', 'All-day outdoor comfort'],
    warranty: '1-Year Coating & Frame Warranty',
    wornByLabel: 'Worn by Siddharth P. (Outdoor Travel)',
    price: 2799,
    rating: 4.7,
    dimensions: '52-18-145 mm',
    image: '/images/frame-olive-wayfarer.jpg',
    tintOverlay: 'rgba(18, 46, 30, 0.36)',
    description: 'Stylish tinted coolers engineered for bright Indian summers and driving.'
  },
  {
    id: 'crystal-cooler-ice',
    name: 'Frost Coolers',
    model: 'Studio',
    productType: 'Coolers',
    shape: 'Square',
    color: 'Clear',
    lensMaterial: 'Standard Plastic',
    frameMaterialType: 'Full-rim frames',
    materialDetail: 'Translucent frame with cool ice-blue UV400 tinted lenses for glare reduction.',
    features: ['Ice-blue UV400 tint', 'Featherlight crystal frame', 'Prescription compatible'],
    warranty: '1-Year Standard Warranty',
    wornByLabel: 'Worn by Divya K. (Casual Streetwear)',
    price: 2199,
    rating: 4.6,
    dimensions: '51-18-142 mm',
    image: '/images/frame-crystal-square.jpg',
    tintOverlay: 'rgba(25, 72, 115, 0.28)',
    description: 'Translucent coolers with soothing ice-blue sun tint and custom Rx support.'
  },
  {
    id: 'aura-hydro-contact',
    name: 'OpticPro Daily Clear (30-Pack)',
    model: 'OpticPro',
    productType: 'Contact Lenses',
    shape: 'Oval',
    color: 'Clear',
    lensMaterial: 'Standard Plastic',
    frameMaterialType: 'Common add-on coating',
    materialDetail: 'Breathable silicone hydrogel daily disposable contact lenses with 58% water content.',
    features: ['High oxygen transmissibility', 'UV blocking hydrogel', 'Moisture-lock surface'],
    warranty: 'Sterile Seal Quality Guarantee',
    wornByLabel: 'Hospital Rx Verified Daily Wear',
    price: 1299,
    rating: 4.9,
    dimensions: 'BC 8.6 / DIA 14.2',
    image: '/images/frame-silver-rimless.jpg',
    tintOverlay: 'rgba(200, 230, 255, 0.2)',
    description: 'Ultra-breathable daily contact lenses custom-matched to your hospital eye prescription.'
  },
  {
    id: 'celeste-toric-contact',
    name: 'OpticPro Toric Monthly (6-Pack)',
    model: 'OpticPro',
    productType: 'Contact Lenses',
    shape: 'Oval',
    color: 'Amber',
    lensMaterial: 'Trivex',
    frameMaterialType: 'Common add-on coating',
    materialDetail: 'Astigmatism-stabilized monthly hydrogel lenses with wettable edge coating.',
    features: ['Astigmatism CYL/AXIS support', '30-day breathable comfort', 'Protein-resistant coating'],
    warranty: 'Sterile Seal Quality Guarantee',
    wornByLabel: 'Custom Astigmatism Rx Fit',
    price: 1999,
    rating: 4.8,
    dimensions: 'BC 8.5 / DIA 14.5',
    image: '/images/frame-gold-round.jpg',
    tintOverlay: 'rgba(180, 140, 80, 0.16)',
    description: 'Monthly toric contact lenses tailored to your OD/OS sphere, cylinder, and axis.'
  },
  {
    id: 'imperial-glass-rx',
    name: 'Imperial Heritage',
    model: 'Atelier',
    productType: 'Normal Glass Frames',
    shape: 'Cat-Eye',
    color: 'Tortoiseshell',
    lensMaterial: 'Glass',
    frameMaterialType: 'Semi-rim frames',
    materialDetail: 'Reinforced semi-rim acetate & metal hybrid frame paired with high-clarity mineral glass lenses.',
    features: ['Optical-grade mineral glass', 'Zero chromatic distortion', 'Precision nose bridge'],
    warranty: '2-Year Atelier Craft Warranty',
    wornByLabel: 'Worn by Nisha T. (Heart Face Fit)',
    price: 6499,
    rating: 4.9,
    dimensions: '51-17-140 mm',
    image: '/images/frame-classic-tortoise.jpg',
    tintOverlay: 'none',
    description: 'Premium semi-rim optical frame crafted for discerning mineral glass prescription wearers.'
  },
  {
    id: 'vincent-chase-vcs13112',
    name: 'VINCENT CHASE EYEWEAR (VC S13112)',
    model: 'Studio',
    productType: 'Sunglasses',
    shape: 'Round',
    color: 'Obsidian',
    lensMaterial: 'Polycarbonate',
    frameMaterialType: 'Full-rim frames',
    materialDetail: 'Full Rim Round Sunglasses • Medium Fit • Men & Women • Polarized & 100% UV Protected.',
    features: [
      'VINCENT CHASE EYEWEAR | Full Rim Round Sunglasses',
      'Polarized And 100% UV Protected',
      'Men & Women | Medium | VC S13112'
    ],
    warranty: '1-Year Polarized Lens & Frame Warranty',
    wornByLabel: 'Men & Women | Medium | VC S13112',
    price: 1500,
    rating: 4.8,
    dimensions: 'Medium • VC S13112',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRm_r_9dm1ujyE_GjN383VJZnPTL1jKwRjTRhpIF1MVA&s=10',
    slideImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRm_r_9dm1ujyE_GjN383VJZnPTL1jKwRjTRhpIF1MVA&s=10',
      'https://m.media-amazon.com/images/I/81uS9p0Z2nL._SL1500_.jpg',
      'https://m.media-amazon.com/images/I/71lbTC7Uh6L._SL1500_.jpg'
    ],
    tintOverlay: 'none',
    description: 'VINCENT CHASE EYEWEAR | Full Rim Round Sunglasses | Polarized And 100% UV Protected | Men & Women | Medium | VC S13112'
  }
  
];

export const LENS_TYPES = [
  {
    id: 'single-vision',
    name: 'Single Vision Prescription',
    subtitle: 'Distance or near reading correction',
    price: 600
  },
  {
    id: 'blue-light',
    name: 'Digital Blue-Light + Prescription',
    subtitle: 'Filters 40% high-energy screen light + anti-glare',
    price: 950
  },
  {
    id: 'high-index',
    name: 'High-Index 1.67 Ultra-Thin',
    subtitle: 'Up to 35% thinner & lighter for stronger prescriptions',
    price: 1650
  },
  {
    id: 'bifocal',
    name: 'Bifocal Prescription',
    subtitle: 'Distinct distance & near reading segments',
    price: 1450
  },
  {
    id: 'progressive',
    name: 'HD Progressive Multifocal',
    subtitle: 'Seamless distance, intermediate & reading transition',
    price: 2499
  }
];

export const LENS_COATINGS = [
  {
    id: 'standard',
    name: 'Anti-Reflective & Scratch Shield',
    price: 0
  },
  {
    id: 'hydrophobic',
    name: 'UV400 + Hydrophobic Smudge-Free',
    price: 350
  },
  {
    id: 'photochromic',
    name: 'Photochromic Sun-Adaptive Tint',
    price: 900
  }
];

export const ORDER_STAGES = [
  'Order Confirmed',
  'Hospital Rx Verified',
  'Custom Lens Lab',
  'Quality Check',
  'Out for Delivery',
  'Delivered'
];

export const INITIAL_ORDERS = [
  {
    orderId: 'OA-IND-8492',
    createdAt: '2026-12-07',
    arrivalDate: '2026-12-12',
    etaText: 'Arriving in 2 days',
    currentLocation: 'Bengaluru Optical Hub — Dispatched to Local Courier',
    stageIndex: 3,
    paymentMethod: 'Online Payment (UPI)',
    totalAmount: 3449,
    frame: FRAMES[0],
    lensType: LENS_TYPES[1],
    coating: LENS_COATINGS[0],
    identity: {
      name: 'Aarav Sharma',
      phone: '+91 98765 43210',
      email: 'aarav.sharma@example.in',
      address: '42 Indiranagar 100ft Rd, Bengaluru, Karnataka 560038'
    },
    prescription: {
      hospitalName: 'Narayana Nethralaya Eye Hospital',
      doctorName: 'Dr. Meera Iyer',
      rxDate: '2026-12-01',
      od: { sph: '-1.75', cyl: '-0.50', axis: '90', add: '' },
      os: { sph: '-1.50', cyl: '-0.25', axis: '85', add: '' },
      pd: '63'
    },
    productRating: 5,
    deliverySatisfaction: 5
  }
];
