export type FinishId = 'walnut' | 'oak' | 'matte-black';

export const FINISHES: Record<FinishId, { label: string; token: string }> = {
  walnut: { label: 'Walnut', token: 'var(--swatch-walnut)' },
  oak: { label: 'Natural Oak', token: 'var(--swatch-oak)' },
  'matte-black': { label: 'Matte Black', token: 'var(--swatch-black)' },
};

export type Category = 'Shelves' | 'Accessories' | 'System';

export interface Product {
  id: string;
  name: string;
  category: Category;
  featured: boolean;
  price: number;
  rating: number;
  reviews: number;
  finishes: FinishId[];
  images: Partial<Record<FinishId, string>>;
  description: string;
  materials: string;
  dimensions: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'apex-desk-shelf',
    name: 'The Apex Desk Shelf',
    category: 'Shelves',
    featured: true,
    price: 280,
    rating: 4.9,
    reviews: 128,
    finishes: ['walnut', 'oak', 'matte-black'],
    images: {
      walnut: '/images/product-shelf.jpg',
      oak: '/images/product-shelf-oak.jpg',
      'matte-black': '/images/product-shelf-black.jpg',
    },
    description:
      'Dual-tier modular riser in solid FSC hardwood with slide-lock aluminum legs and a merino felt lower tray.',
    materials: 'Solid hardwood, 6061 aluminum, 3 mm merino felt',
    dimensions: '116 × 23 × 11.2 cm · 45 kg load',
  },
  {
    id: 'ergonomic-monitor-arm',
    name: 'Ergonomic Monitor Arm',
    category: 'Accessories',
    featured: true,
    price: 190,
    rating: 4.8,
    reviews: 96,
    finishes: ['walnut', 'oak', 'matte-black'],
    images: {
      walnut: '/images/product-arm.jpg',
      oak: '/images/product-arm-oak.jpg',
      'matte-black': '/images/product-arm-black.jpg',
    },
    description:
      'Gas-spring monitor mount in bead-blasted aluminum with internal cable routing and a wood inlay clamp.',
    materials: 'CNC 6061 aluminum, steel spring, hardwood inlay',
    dimensions: '17"–38" displays · VESA 75/100 · 11 kg load',
  },
  {
    id: 'leather-merino-desk-mat',
    name: 'Leather & Merino Wool Desk Mat',
    category: 'Accessories',
    featured: true,
    price: 120,
    rating: 4.9,
    reviews: 214,
    finishes: ['walnut', 'oak', 'matte-black'],
    images: {
      walnut: '/images/product-mat.jpg',
      oak: '/images/product-mat-oak.jpg',
      'matte-black': '/images/product-mat-black.jpg',
    },
    description:
      'Acoustic-dampening German merino wool felt paired with a vegetable-tanned full-grain leather border.',
    materials: 'Merino wool felt, full-grain leather, cork base',
    dimensions: '90 × 40 × 0.4 cm',
  },
  {
    id: 'magsafe-dock',
    name: 'MagSafe Dock',
    category: 'Accessories',
    featured: true,
    price: 90,
    rating: 4.7,
    reviews: 87,
    finishes: ['walnut', 'oak', 'matte-black'],
    images: {
      walnut: '/images/product-magsafe.jpg',
      oak: '/images/product-magsafe-oak.jpg',
      'matte-black': '/images/product-magsafe-black.jpg',
    },
    description:
      'Weighted one-handed magnetic stand turned from solid timber with an angled 15W Qi2 charging puck.',
    materials: 'Hardwood base, steel weight, anodized aluminum',
    dimensions: '8.8 × 8.8 × 13.4 cm · 620 g',
  },
  {
    id: 'complete-apex-system',
    name: 'The Complete Apex System',
    category: 'System',
    featured: false,
    price: 480,
    rating: 5.0,
    reviews: 64,
    finishes: ['walnut', 'oak', 'matte-black'],
    images: {
      walnut: '/images/ecosystem-desk.jpg',
      oak: '/images/product-shelf-oak.jpg',
      'matte-black': '/images/product-shelf-black.jpg',
    },
    description:
      'Apex Desk Shelf, Ergonomic Monitor Arm, and MagSafe Dock matched from a single timber batch.',
    materials: 'Batch-matched FSC timber, 6061 aluminum, merino felt',
    dimensions: 'Desks 120 cm and wider',
  },
  {
    id: 'under-desk-cable-canal',
    name: 'Under-Desk Cable Canal',
    category: 'Accessories',
    featured: false,
    price: 110,
    rating: 4.8,
    reviews: 52,
    finishes: ['matte-black'],
    images: {
      'matte-black': '/images/ecosystem-desk.jpg',
    },
    description:
      'Extruded aluminum cable spine mounted beneath the rear desk edge for power bricks and display cords.',
    materials: 'Powder-coated 6061 aluminum, silicone channels',
    dimensions: '80 × 12 × 6.5 cm · Clamp or flush mount',
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);

export function productImage(product: Product, finish: FinishId): string {
  return product.images[finish] ?? product.images[product.finishes[0]]!;
}

export interface SystemPin {
  id: string;
  label: string;
  detail: string;
  x: number;
  y: number;
  side: 'left' | 'right';
}

export const SYSTEM_PINS: SystemPin[] = [
  {
    id: 'magsafe-tray',
    label: 'MagSafe Wireless Charging Tray',
    detail: '15W Qi2 charging pad with a recessed walnut catchall.',
    x: 30.2,
    y: 66.5,
    side: 'right',
  },
  {
    id: 'aluminum-legs',
    label: 'CNC-Machined Aluminum Shelf Legs',
    detail: '6061-T6 aluminum legs lock into the underside slide rail.',
    x: 83.6,
    y: 59.0,
    side: 'left',
  },
  {
    id: 'cable-canal',
    label: 'Integrated Under-Desk Cable Canal',
    detail: 'Conceals power bricks and cords beneath the rear edge.',
    x: 53.5,
    y: 88.2,
    side: 'left',
  },
];

export const STORIES = [
  {
    id: 'hannah',
    author: 'Hannah Lindholm',
    city: 'Copenhagen',
    quote:
      'Raising my display to eye level cleared up afternoon neck tension. The oiled walnut reads like furniture, not hardware.',
    image: '/images/hero-desk.jpg',
    alt: 'Sunlit desk with the walnut Apex Desk Shelf and curved monitor',
  },
  {
    id: 'david',
    author: 'David Okafor',
    city: 'Lagos',
    quote:
      'Every seam aligns cleanly. With cables hidden in the canal and notebooks under the shelf, the desk stays calm all day.',
    image: '/images/note-david.jpg',
    alt: 'Walnut, white oak, aluminum rail, merino felt, and leather material samples',
  },
  {
    id: 'claire',
    author: 'Claire Takahashi',
    city: 'London',
    quote:
      'The merino mat softens keyboard acoustics, and the MagSafe dock stays planted when lifting a phone one-handed.',
    image: '/images/note-claire.jpg',
    alt: 'Minimalist oak desk with charcoal wool felt mat, keyboard, and notebook',
  },
];

export const PRESS = ['WIRED', 'Fast Company', 'Wallpaper*', 'GQ', 'TechCrunch'] as const;

export const FILM_FRAMES = [
  { title: 'Architecture', image: '/images/hero-dark-desk.jpg' },
  { title: 'Modular Rail', image: '/images/ecosystem-desk.jpg' },
  { title: 'Joinery', image: '/images/craftsmanship-detail.jpg' },
  { title: 'Materials', image: '/images/note-david.jpg' },
] as const;

export const FREE_SHIPPING_AT = 150;
