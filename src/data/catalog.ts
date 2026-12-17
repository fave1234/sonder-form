export type FinishId = 'walnut' | 'oak' | 'matte-black';

export interface FinishOption {
  id: FinishId;
  label: string;
  /** References semantic CSS custom property defined in src/index.css */
  swatchToken: string;
  materialNote: string;
}

export const FINISHES: Record<FinishId, FinishOption> = {
  walnut: {
    id: 'walnut',
    label: 'Walnut',
    swatchToken: 'var(--color-swatch-walnut)',
    materialNote: 'Hand-oiled American Walnut',
  },
  oak: {
    id: 'oak',
    label: 'Oak',
    swatchToken: 'var(--color-swatch-oak)',
    materialNote: 'Natural FSC White Oak',
  },
  'matte-black': {
    id: 'matte-black',
    label: 'Matte Black',
    swatchToken: 'var(--color-swatch-black)',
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
  tags: string[];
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
    tags: ['Apex', 'Modular'],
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
      'matte-black': '/images/product-arm-black.jpg',
    },
    hasDedicatedImage: {
      walnut: true,
      oak: true,
      'matte-black': true,
    },
    shortDescription:
      'Precision gas-spring monitor mount sculpted in bead-blasted aluminum with hidden cable routing and a solid wood inlay clamp cap.',
    materials: 'CNC 6061 aluminum, tension-calibrated steel spring, timber inlay',
    dimensions: 'Fits 17"–38" displays · VESA 75/100 · Up to 11 kg',
    leadTime: 'Ships free in 1–2 business days',
    tags: ['Ergonomics', '6061-T6'],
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
      oak: '/images/product-mat-oak.jpg',
      'matte-black': '/images/product-mat-black.jpg',
    },
    hasDedicatedImage: {
      walnut: true,
      oak: true,
      'matte-black': true,
    },
    shortDescription:
      'Plush acoustic-dampening German merino wool felt paired with a vegetable-tanned full-grain leather zone that softens daily typing.',
    materials: '100% OEKO-TEX merino wool felt, full-grain vegetable-tanned leather',
    dimensions: '90 × 40 × 0.4 cm · Natural cork non-slip underside',
    leadTime: 'Ships in 1–2 business days',
    tags: ['Textile', 'Leather'],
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
      oak: '/images/product-magsafe-oak.jpg',
      'matte-black': '/images/product-magsafe-black.jpg',
    },
    hasDedicatedImage: {
      walnut: true,
      oak: true,
      'matte-black': true,
    },
    shortDescription:
      'Weighted one-handed magnetic phone stand turned from a solid timber cylinder and paired with an angled 15W anodized aluminum charging puck.',
    materials: 'Turned hardwood base, steel counterweight, anodized aluminum',
    dimensions: '8.8 × 8.8 × 13.4 cm · 620 g · Braided 1.8m USB-C included',
    leadTime: 'Ships in 1–2 business days',
    tags: ['15W Qi2', 'Weighted'],
  },
];

/** Additional pieces surfaced in search & catalog modal to represent the $90–$480 range. */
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
    tags: ['Bundle', 'Save $80'],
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
    tags: ['Routing', 'Aluminum'],
  },
];

export const ALL_PRODUCTS: Product[] = [...BESTSELLERS, ...CATALOG_EXTRAS];

export interface EcosystemPin {
  id: string;
  index: string;
  label: string;
  spec: string;
  primaryTag: string;
  secondaryTag: string;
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
    primaryTag: '15W Qi2',
    secondaryTag: 'Walnut',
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
    primaryTag: '6061-T6',
    secondaryTag: 'Slide-Lock',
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
    primaryTag: 'Zero-Drill',
    secondaryTag: 'Aluminum',
    detail:
      'Tucks power bricks and braided USB-C leads flush beneath the rear edge so every angle of your workspace stays visually quiet.',
    x: 53.5,
    y: 88.2,
    labelPlacement: 'left',
  },
];

export interface ReviewItem {
  id: string;
  headline: string;
  quote: string;
  author: string;
  role: string;
  city: string;
  product: string;
  image: string;
  imageAlt: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    headline: 'A calmer studio base for long design sprints',
    quote:
      'Raising my display to eye level cleared up the neck tension I used to feel by three o’clock. The oiled walnut feels like a piece of architectural furniture rather than a tech accessory.',
    author: 'Hannah Lindholm',
    role: 'Staff Product Designer',
    city: 'Copenhagen',
    product: 'The Apex Desk Shelf',
    image: '/images/hero-desk.jpg',
    imageAlt: 'Sunlit designer desk featuring the modular walnut Apex Desk Shelf and ultrawide monitor',
  },
  {
    id: 'rev-2',
    headline: 'Sub-millimeter tolerances across every material',
    quote:
      'Every seam lines up within a hair. Once my cables disappeared into the canal and my notebooks slid beneath the shelf, sitting down to start the morning immediately felt calmer.',
    author: 'David Okafor',
    role: 'Engineering Director',
    city: 'Lagos',
    product: 'Complete Apex System',
    image: '/images/note-david.jpg',
    imageAlt: 'Flat-lay material palette showing walnut, white oak, CNC aluminum rail, merino felt, and leather samples',
  },
  {
    id: 'rev-3',
    headline: 'Tactile quietude on a minimalist oak worktop',
    quote:
      'The merino mat softens keyboard acoustics more than I expected, and the MagSafe dock is heavy enough to lift my phone cleanly with one hand without ever sliding across the desk.',
    author: 'Claire Takahashi',
    role: 'Architectural Partner',
    city: 'London',
    product: 'Desk Mat & MagSafe Dock',
    image: '/images/note-claire.jpg',
    imageAlt: 'Minimalist studio desk corner with charcoal wool desk mat, compact keyboard, and ceramic cup',
  },
];

export interface PressItem {
  id: string;
  name: string;
  note: string;
}

export const PRESS_ITEMS: PressItem[] = [
  { id: 'wired', name: 'WIRED', note: '“Architectural discipline applied to everyday desk hardware.”' },
  { id: 'fast-company', name: 'Fast Company', note: '“Modular ergonomics that elevate posture without visual noise.”' },
  { id: 'wallpaper', name: 'Wallpaper*', note: '“Timber and billet aluminum executed like gallery furniture.”' },
  { id: 'gq', name: 'GQ', note: '“The single cleanest upgrade for a remote executive studio.”' },
  { id: 'techcrunch', name: 'TechCrunch', note: '“Zero loose cables, slide-lock precision, lifetime durability.”' },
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
    caption: 'A workspace reduced to honest lines, eye-level ergonomics, and sculpted walnut.',
    image: '/images/hero-dark-desk.jpg',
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
    title: 'Material Palette',
    caption: 'American walnut, white oak, 6061 aluminum, and German merino felt — engineered for focus, designed for life.',
    image: '/images/note-david.jpg',
    durationSec: '1:12 — 1:35',
  },
];

export const FREE_SHIPPING_THRESHOLD = 150;
