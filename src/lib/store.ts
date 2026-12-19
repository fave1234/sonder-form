import { FREE_SHIPPING_AT, PRODUCTS, type FinishId, type Product } from '../data/catalog';

export interface CartItem {
  key: string;
  productId: string;
  finish: FinishId;
  quantity: number;
}

const STORAGE_KEY = 'sonder-form.bag.v1';

export const cartKey = (productId: string, finish: FinishId) => `${productId}__${finish}`;

export function addToCart(items: CartItem[], productId: string, finish: FinishId): CartItem[] {
  const key = cartKey(productId, finish);
  const existing = items.find((i) => i.key === key);
  if (existing) {
    return items.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
  }
  return [...items, { key, productId, finish, quantity: 1 }];
}

export function stepCartQty(items: CartItem[], key: string, delta: number): CartItem[] {
  return items
    .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
    .filter((i) => i.quantity > 0);
}

export function removeFromCart(items: CartItem[], key: string): CartItem[] {
  return items.filter((i) => i.key !== key);
}

export function resolveProduct(productId: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === productId);
}

export function cartTotals(items: CartItem[]) {
  let count = 0;
  let subtotal = 0;
  for (const item of items) {
    const product = resolveProduct(item.productId);
    if (!product) continue;
    count += item.quantity;
    subtotal += product.price * item.quantity;
  }
  const freeShipping = subtotal >= FREE_SHIPPING_AT;
  return {
    count,
    subtotal,
    freeShipping,
    remainingForFree: Math.max(0, FREE_SHIPPING_AT - subtotal),
    progressPct: Math.min(100, (subtotal / FREE_SHIPPING_AT) * 100),
    shipping: subtotal === 0 || freeShipping ? 0 : 15,
  };
}

export function loadCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is CartItem => {
      if (!item || typeof item !== 'object') return false;
      const product = resolveProduct(item.productId);
      return (
        Boolean(product) &&
        product!.finishes.includes(item.finish) &&
        item.key === cartKey(item.productId, item.finish) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );
    });
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota / private-mode errors.
  }
}

export const formatPrice = (amount: number) => `$${amount.toFixed(2)}`;

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
