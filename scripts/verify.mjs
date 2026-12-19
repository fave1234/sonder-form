import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const ROOT = process.cwd();

function walk(dir, ext) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, ext));
    else if (ext.some((e) => entry.name.endsWith(e))) out.push(full);
  }
  return out;
}

function contrastRatio(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const l1 = Math.max(lum(a), lum(b));
  const l2 = Math.min(lum(a), lum(b));
  return (l1 + 0.05) / (l2 + 0.05);
}

let vite;

before(async () => {
  vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
});

after(async () => {
  await vite?.close();
});

describe('cart store helpers', () => {
  it('adds, merges, separates finishes, updates, removes, and computes shipping', async () => {
    const store = await vite.ssrLoadModule('/src/lib/store.ts');
    let bag = [];
    bag = store.addToCart(bag, 'magsafe-dock', 'walnut');
    assert.equal(bag.length, 1);
    assert.equal(store.cartTotals(bag).subtotal, 90);
    assert.equal(store.cartTotals(bag).remainingForFree, 60);
    assert.equal(store.cartTotals(bag).shipping, 15);

    bag = store.addToCart(bag, 'magsafe-dock', 'walnut');
    assert.equal(bag.length, 1);
    assert.equal(bag[0].quantity, 2);
    assert.equal(store.cartTotals(bag).freeShipping, true);
    assert.equal(store.cartTotals(bag).shipping, 0);

    bag = store.addToCart(bag, 'magsafe-dock', 'oak');
    assert.equal(bag.length, 2);

    bag = store.stepCartQty(bag, store.cartKey('magsafe-dock', 'oak'), -1);
    assert.equal(bag.length, 1);

    bag = store.removeFromCart(bag, store.cartKey('magsafe-dock', 'walnut'));
    assert.equal(bag.length, 0);
    assert.equal(store.cartTotals(bag).shipping, 0);

    assert.equal(store.formatPrice(280), '$280.00');
    assert.equal(store.isValidEmail('studio@sonderform.com'), true);
    assert.equal(store.isValidEmail('not-an-email'), false);
  });
});

describe('scroll & parallax math', () => {
  it('computes clamped progress across hero, viewport, enter, and document bounds', async () => {
    const scroll = await vite.ssrLoadModule('/src/lib/scroll.ts');

    assert.equal(scroll.heroProgress(-50, 800), 0);
    assert.equal(scroll.heroProgress(0, 800), 0);
    assert.equal(scroll.heroProgress(400, 800), 0.5);
    assert.equal(scroll.heroProgress(1200, 800), 1);
    assert.equal(scroll.heroProgress(100, 0), 0);

    // Entering bottom (-1), centered (0), exiting top (+1)
    assert.equal(scroll.viewProgress(1000, 400, 1000), -1);
    assert.equal(scroll.viewProgress(300, 400, 1000), 0);
    assert.equal(scroll.viewProgress(-400, 400, 1000), 1);

    // Enter progress starts at 0, settles to 1, and forces 1 at page end
    assert.equal(scroll.enterProgress(1000, 500, 1000, false), 0);
    assert.equal(scroll.enterProgress(750, 500, 1000, false), 0.5);
    assert.equal(scroll.enterProgress(500, 500, 1000, false), 1);
    assert.equal(scroll.enterProgress(950, 500, 1000, true), 1);

    assert.equal(scroll.pageProgress(0, 4000), 0);
    assert.equal(scroll.pageProgress(2000, 4000), 0.5);
    assert.equal(scroll.pageProgress(5000, 4000), 1);
    assert.equal(scroll.pageProgress(100, 0), 0);

    // SSR no-op safety when window is undefined
    assert.doesNotThrow(() => scroll.syncParallax(0));
    assert.doesNotThrow(() => scroll.setScrollLocked(true));
    assert.doesNotThrow(() => scroll.initScrollMotion()());
  });
});

describe('catalog & assets', () => {
  it('has unique product IDs, dedicated images for every finish, valid pins, and no unused images', async () => {
    const { PRODUCTS, SYSTEM_PINS, STORIES, FILM_FRAMES, productImage } =
      await vite.ssrLoadModule('/src/data/catalog.ts');

    const ids = new Set(PRODUCTS.map((p) => p.id));
    assert.equal(ids.size, PRODUCTS.length);

    const referenced = new Set([
      '/images/hero-dark-desk.jpg',
      '/images/ecosystem-desk.jpg',
      '/images/craftsmanship-detail.jpg',
      ...STORIES.map((s) => s.image),
      ...FILM_FRAMES.map((f) => f.image),
    ]);

    for (const p of PRODUCTS) {
      assert.ok(p.finishes.length > 0, `${p.id} must have >= 1 finish`);
      for (const f of p.finishes) {
        assert.ok(p.images[f], `missing image for ${p.id}/${f}`);
        const src = productImage(p, f);
        referenced.add(src);
        assert.ok(fs.existsSync(path.join(ROOT, 'public', src)), `missing public${src}`);
        assert.ok(fs.existsSync(path.join(ROOT, 'dist', src)), `missing dist${src}`);
      }
    }

    for (const pin of SYSTEM_PINS) {
      assert.ok(pin.x > 0 && pin.x < 100 && pin.y > 0 && pin.y < 100, `pin out of bounds: ${pin.id}`);
    }

    for (const file of fs.readdirSync(path.join(ROOT, 'public/images'))) {
      assert.ok(referenced.has(`/images/${file}`), `unused image public/images/${file}`);
    }
  });
});

describe('design tokens & source hygiene', () => {
  it('keeps raw hex literals and rounded corners out of TS/TSX', () => {
    for (const file of walk(path.join(ROOT, 'src'), ['.ts', '.tsx'])) {
      const code = fs.readFileSync(file, 'utf8');
      assert.doesNotMatch(code, /#[0-9a-fA-F]{3,8}\b/, `raw hex in ${file}`);
      assert.doesNotMatch(code, /\brounded-/, `rounded-* class in ${file}`);
    }
  });

  it('compiles all core DESIGN.md tokens and meets WCAG 2.2 AA contrast', () => {
    const cssFile = fs.readdirSync(path.join(ROOT, 'dist/assets')).find((f) => f.endsWith('.css'));
    assert.ok(cssFile, 'compiled CSS missing');
    const css = fs.readFileSync(path.join(ROOT, 'dist/assets', cssFile), 'utf8').toLowerCase();

    for (const alts of [
      ['#1b1a17'], ['#f9f8f6'], ['#1e1d1a'], ['#2d3a2f'], ['#e7e4dc'],
      ['#fff', '#ffffff'], ['#9e6b47'], ['#6e6a63'],
      ['plus jakarta sans variable'], ['schibsted grotesk variable'],
      ['6.4px'], ['12.8px'], ['22.4px'], ['27px'], ['28.8px'], ['32px'], ['33.6px'],
      ['300ms', '.3s'], ['focus-visible'], ['prefers-reduced-motion'],
      ['hero-curtain'], ['px-hero-media'], ['px-stage'], ['px-wordmark-rise'], ['scroll-progress'],
    ]) {
      assert.ok(alts.some((t) => css.includes(t)), `missing CSS token ${alts.join(' / ')}`);
    }

    assert.doesNotMatch(css, /#e9ff64/i);

    for (const [fg, bg] of [
      ['#1b1a17', '#f9f8f6'],
      ['#1b1a17', '#ffffff'],
      ['#ffffff', '#2d3a2f'],
      ['#ffffff', '#9e6b47'],
      ['#ffffff', '#1e1d1a'],
      ['#6e6a63', '#f9f8f6'],
      ['#6e6a63', '#ffffff'],
      ['#8f1d1d', '#f9f8f6'],
    ]) {
      assert.ok(contrastRatio(fg, bg) >= 4.5, `contrast ${fg} on ${bg} < 4.5`);
    }
  });
});

describe('SSR rendering & overlays', () => {
  it('renders App with valid anchor targets and existing images', async () => {
    const { App } = await vite.ssrLoadModule('/src/App.tsx');
    const html = renderToStaticMarkup(React.createElement(App));

    const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
    for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(ids.has(target), `broken anchor #${target}`);
    }
    for (const [, src] of html.matchAll(/src="(\/images\/[^"]+)"/g)) {
      assert.ok(fs.existsSync(path.join(ROOT, 'dist', src)), `missing built image ${src}`);
    }
    for (const expected of [
      'Shop The System',
      'Watch Film',
      '128 reviews',
      '$280.00',
      'Natural Oak',
      'filter-pill',
      'swatch-dot',
      'The Apex Desk Shelf',
      'Ergonomic Monitor Arm',
      'Leather &amp; Merino Wool Desk Mat',
      'MagSafe Dock',
      'MagSafe Wireless Charging Tray',
      'CNC-Machined Aluminum Shelf Legs',
      'Integrated Under-Desk Cable Canal',
      'WIRED',
      'Fast Company',
      'Wallpaper*',
      'GQ',
      'TechCrunch',
      'Free carbon-neutral shipping ($150+)',
      '30-day home trial',
      'Lifetime warranty',
      'mailto:studio@sonderform.com',
      'data-parallax="hero"',
      'data-parallax="view"',
      'data-parallax="enter"',
      'hero-curtain',
      'scroll-progress',
    ]) {
      assert.ok(html.includes(expected), `missing expected copy: ${expected}`);
    }
    // #top must stay on the non-sticky root wrapper, not inside the sticky hero section
    assert.equal((html.match(/id="top"/g) ?? []).length, 1);
    assert.doesNotMatch(html, /id="top"[^>]*hero-curtain|hero-curtain[^>]*id="top"/);
  });

  it('renders all 5 overlays in open state with accurate initial finish', async () => {
    const { PRODUCTS } = await vite.ssrLoadModule('/src/data/catalog.ts');
    const { CartDrawer } = await vite.ssrLoadModule('/src/components/CartDrawer.tsx');
    const { SearchDialog } = await vite.ssrLoadModule('/src/components/SearchDialog.tsx');
    const { ProductDialog } = await vite.ssrLoadModule('/src/components/ProductDialog.tsx');
    const { FilmDialog } = await vite.ssrLoadModule('/src/components/FilmDialog.tsx');
    const { AccountDialog } = await vite.ssrLoadModule('/src/components/AccountDialog.tsx');
    const noop = () => {};

    const cartHtml = renderToStaticMarkup(
      React.createElement(CartDrawer, {
        open: true,
        items: [{ key: 'apex-desk-shelf__oak', productId: 'apex-desk-shelf', finish: 'oak', quantity: 1 }],
        onClose: noop,
        onStep: noop,
        onRemove: noop,
        onClear: noop,
      }),
    );
    assert.match(cartHtml, /Free shipping/);
    assert.match(cartHtml, /\$280/);
    assert.match(cartHtml, /data-lenis-prevent/);

    const searchHtml = renderToStaticMarkup(
      React.createElement(SearchDialog, { open: true, onClose: noop, onInspect: noop, onAdd: noop }),
    );
    assert.match(searchHtml, /\$480/);

    const dock = PRODUCTS.find((p) => p.id === 'magsafe-dock');
    const productHtml = renderToStaticMarkup(
      React.createElement(ProductDialog, {
        product: dock,
        initialFinish: 'matte-black',
        onClose: noop,
        onAdd: noop,
      }),
    );
    assert.match(productHtml, /product-magsafe-black\.jpg/);

    assert.match(
      renderToStaticMarkup(React.createElement(FilmDialog, { open: true, onClose: noop })),
      /Architecture/,
    );
    assert.match(
      renderToStaticMarkup(React.createElement(AccountDialog, { open: true, onClose: noop })),
      /Sign in/,
    );
  });
});
