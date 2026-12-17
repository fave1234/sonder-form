export type FinishId = 'walnut' | 'oak' | 'matte-black';

export interface FinishOption {
  id: FinishId;
  label: string;
  swatchHex: string;
  materialNote: string;
}

export const FINISHES: Record<FinishId, FinishOption> = {
  walnut: {
    id: 'walnut',
    label: 'Walnut',
    swatchHex: '#7B4F33',
    materialNote: 'Hand-oiled American Walnut',
  },
  oak: {
    id: 'oak',
    label: 'Oak',
    swatchHex: '#CBB18B',
    materialNote: 'Natural FSC White Oak',
  },
  'matte-black': {
    id: 'matte-black',
    label: 'Matte Black',
    swatchHex: '#232220',
    materialNote: 'Ebonized Ash & Anodized Black',
  },
};

export const FINISH_ORDER: FinishId[] = ['walnut', 'oak', 'matte-black'];

export interface Product {
  id: string;
  name: string;
  category: 'Desk Shelves' | 'Accessories' | 'System';
  price: number;
  rating: number;
  reviewsCount: number;
  defaultFinish: FinishId;
  images: Record<FinishId, string>;
  hasDedicatedImage: Record<FinishId, boolean>;
  shortDescription: string;
  materials: string;
  dimensions: string;
  leadTime: string;
}

export const BESTSELLERS: Product[] = [
  {
    id: 'apex-desk-shelf',
    name: 'The Apex Desk Shelf',
    category: 'Desk Shelves',
    price: 280,
    rating: 4.9,
    reviewsCount: 128,
    defaultFinish: 'walnut',
    images: {
      walnut: '/images/product-shelf.jpg',
      oak: '/images/product-shelf-oak.jpg',
      'matte-black': '/images/product-shelf-black.jpg',
    },
    hasDedicatedImage: {
      walnut: true,
      oak: true,
      'matte-black': true,
    },
    shortDescription:
      'Dual-tier modular riser milled from solid FSC-certified timber with slide-lock aluminum legs and a German merino felt lower tray.',
    materials: 'Solid hardwood, 6061 anodized aluminum, 3mm merino felt',
    dimensions: '116 × 23 × 11.2 cm · Supports up to 45 kg',
    leadTime: 'Ships free in 1–2 business days',
  },
  {
    id: 'ergonomic-monitor-arm',
    name: 'Ergonomic Monitor Arm',
    category: 'Accessories',
    price: 190,
    rating: 4.8,
    reviewsCount: 96,
    defaultFinish: 'walnut',
    images: {
      walnut: '/images/product-arm.jpg',
      oak: '/images/product-arm-oak.jpg',
      'matte-black': '/images/product-arm.jpg',
    },
    hasDedicatedImage: {
      walnut: true,
      oak: true,
      'matte-black': false,
    },
    shortDescription:
      'Precision gas-spring monitor mount sculpted in bead-blasted aluminum with hidden cable routing and a solid wood inlay clamp cap.',
    materials: 'CNC 6061 aluminum, tension-calibrated steel spring, timber inlay',
    dimensions: 'Fits 17"–38" displays · VESA 75/100 · Up to 11 kg',
    leadTime: 'Ships free in 1–2 business days',
  },
  {
    id: 'leather-merino-desk-mat',
    name: 'Leather & Merino Wool Desk Mat',
    category: 'Accessories',
    price: 120,
    rating: 4.9,
    reviewsCount: 214,
    defaultFinish: 'walnut',
    images: {
      walnut: '/images/product-mat.jpg',
      oak: '/images/product-mat.jpg',
      'matte-black': '/images/product-mat.jpg',
    },
    hasDedicatedImage: {
      walnut: true,
      oak: false,
      'matte-black': false,
    },
    shortDescription:
      'Plush acoustic-dampening German merino wool felt paired with a vegetable-tanned full-grain leather zone that softens daily typing.',
    materials: '100% OEKO-TEX merino wool felt, full-grain vegetable-tanned leather',
    dimensions: '90 × 40 × 0.4 cm · Natural cork non-slip underside',
    leadTime: 'Ships in 1–2 business days',
  },
  {
    id: 'magsafe-dock',
    name: 'MagSafe Dock',
    category: 'Accessories',
    price: 90,
    rating: 4.7,
    reviewsCount: 87,
    defaultFinish: 'walnut',
    images: {
      walnut: '/images/product-magsafe.jpg',
      oak: '/images/product-magsafe.jpg',
      'matte-black': '/images/product-magsafe.jpg',
    },
    hasDedicatedImage: {
      walnut: true,
      oak: false,
      'matte-black': false,
    },
    shortDescription:
      'Weighted one-handed magnetic phone stand turned from a solid timber cylinder and paired with an angled 15W anodized aluminum charging puck.',
    materials: 'Turned hardwood base, steel counterweight, anodized aluminum',
    dimensions: '8.8 × 8.8 × 13.4 cm · 620 g · Braided 1.8m USB-C included',
    leadTime: 'Ships in 1–2 business days',
  },
];

/** Additional pieces surfaced in search to represent the full $90–$480 catalog range. */
export const CATALOG_EXTRAS: Product[] = [
  {
    id: 'complete-apex-system',
    name: 'The Complete Apex System',
    category: 'System',
    price: 480,
    rating: 5.0,
    reviewsCount: 64,
    defaultFinish: 'walnut',
    images: {
      walnut: '/images/ecosystem-desk.jpg',
      oak: '/images/product-shelf-oak.jpg',
      'matte-black': '/images/product-shelf-black.jpg',
    },
    hasDedicatedImage: {
      walnut: true,
      oak: true,
      'matte-black': true,
    },
    shortDescription:
      'Our flagship cohesive setup: The Apex Desk Shelf, Ergonomic Monitor Arm, and MagSafe Dock matched from a single timber batch (save $80).',
    materials: 'Batch-matched FSC timber, 6061 aluminum, merino felt',
    dimensions: 'Designed for desks 120 cm and wider',
    leadTime: 'Ships free in 1–2 business days',
  },
  {
    id: 'under-desk-cable-canal',
    name: 'Under-Desk Cable Canal',
    category: 'Accessories',
    price: 110,
    rating: 4.8,
    reviewsCount: 52,
    defaultFinish: 'matte-black',
    images: {
      walnut: '/images/ecosystem-desk.jpg',
      oak: '/images/ecosystem-desk.jpg',
      'matte-black': '/images/ecosystem-desk.jpg',
    },
    hasDedicatedImage: {
      walnut: false,
      oak: false,
      'matte-black': true,
    },
    shortDescription:
      'Low-profile extruded aluminum cable spine that mounts cleanly beneath the rear desk edge, concealing power bricks and display cords from sight.',
    materials: 'Powder-coated 6061 aluminum, silicone strain channels',
    dimensions: '80 × 12 × 6.5 cm · Clamp or flush-mount hardware included',
    leadTime: 'Ships in 1–2 business days',
  },
];

export const ALL_PRODUCTS: Product[] = [...BESTSELLERS, ...CATALOG_EXTRAS];

export interface EcosystemPin {
  id: string;
  index: string;
  label: string;
  spec: string;
  detail: string;
  /** Pin center coordinates as percentages of the 16:9 image */
  x: number;
  y: number;
  /** Desktop floating label alignment relative to the pin dot */
  labelPlacement: 'right' | 'left';
}

export const ECOSYSTEM_PINS: EcosystemPin[] = [
  {
    id: 'magsafe-tray',
    index: '01',
    label: 'MagSafe Wireless Charging Tray',
    spec: '15W Qi2 · Solid Walnut & Anodized Pad',
    detail:
      'Snaps cleanly into position alongside your shelf with a recessed catchall dish for keys, AirPods, or a mechanical watch.',
    x: 30.2,
    y: 66.5,
    labelPlacement: 'right',
  },
  {
    id: 'aluminum-legs',
    index: '02',
    label: 'CNC-Machined Aluminum Shelf Legs',
    spec: '6061-T6 Billet · Slide-Lock Rail Interface',
    detail:
      'Precision-milled legs lock seamlessly into the underside channel with micro-cork feet that protect natural wood desktops.',
    x: 83.6,
    y: 59.0,
    labelPlacement: 'left',
  },
  {
    id: 'cable-canal',
    index: '03',
    label: 'Integrated Under-Desk Cable Canal',
    spec: 'Concealed Routing · Zero-Drill Option',
    detail:
      'Tucks power bricks and braided USB-C leads flush beneath the rear edge so every angle of your workspace stays visually quiet.',
    x: 53.5,
    y: 88.2,
    labelPlacement: 'left',
  },
];

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  product: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      'Raising my display to eye level cleared up the neck tension I used to feel by three o’clock. The oiled walnut feels like a piece of dining room furniture rather than a tech accessory.',
    author: 'Hannah Lindholm',
    role: 'Staff Product Designer',
    product: 'The Apex Desk Shelf',
  },
  {
    id: 'rev-2',
    quote:
      'Every seam lines up within a hair. Once my cables disappeared into the canal and my notebooks slid beneath the shelf, sitting down to start the morning immediately felt calmer.',
    author: 'David Okafor',
    role: 'Engineering Director',
    product: 'The Complete Apex System',
  },
  {
    id: 'rev-3',
    quote:
      'The merino mat softens keyboard acoustics more than I expected, and the MagSafe dock is heavy enough to lift my phone cleanly with one hand without ever sliding across the desk.',
    author: 'Claire Takahashi',
    role: 'Architectural Partner',
    product: 'Desk Mat & MagSafe Dock',
  },
];

export interface FilmChapter {
  id: string;
  number: string;
  title: string;
  caption: string;
  image: string;
  durationSec: string;
}

export const FILM_CHAPTERS: FilmChapter[] = [
  {
    id: 'ch-1',
    number: '01',
    title: 'Quiet Architecture',
    caption: 'A workspace reduced to honest lines, eye-level ergonomics, and natural morning light.',
    image: '/images/hero-desk.jpg',
    durationSec: '0:00 — 0:24',
  },
  {
    id: 'ch-2',
    number: '02',
    title: 'The Modular Rail',
    caption: 'Magnetic mounts and slide-lock aluminum legs reconfigured in seconds without clutter.',
    image: '/images/ecosystem-desk.jpg',
    durationSec: '0:24 — 0:48',
  },
  {
    id: 'ch-3',
    number: '03',
    title: 'Timber Meets Billet',
    caption: 'FSC-certified American walnut hand-rubbed with plant oil, joined flush to CNC-milled aluminum.',
    image: '/images/craftsmanship-detail.jpg',
    durationSec: '0:48 — 1:12',
  },
  {
    id: 'ch-4',
    number: '04',
    title: 'Tactile Everyday Objects',
    caption: 'From the weighted 620-gram MagSafe dock to German merino felt — engineered for focus, designed for life.',
    image: '/images/product-shelf.jpg',
    durationSec: '1:12 — 1:35',
  },
];

export const FREE_SHIPPING_THRESHOLD = 150;
