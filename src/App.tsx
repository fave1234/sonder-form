import { useCallback, useEffect, useState } from 'react';
import { AccountDialog } from './components/AccountDialog';
import { CartDrawer } from './components/CartDrawer';
import { Ecosystem } from './components/Ecosystem';
import { FilmDialog } from './components/FilmDialog';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProductDialog } from './components/ProductDialog';
import { ProductGrid } from './components/ProductGrid';
import { SearchDialog } from './components/SearchDialog';
import { Guarantees, Hero, Materials, PressRow, Stories } from './components/Sections';
import type { FinishId, Product } from './data/catalog';
import {
  addToCart,
  cartTotals,
  loadCart,
  removeFromCart,
  saveCart,
  stepCartQty,
  type CartItem,
} from './lib/store';
import { initScrollMotion } from './lib/scroll';

type Overlay =
  | { kind: 'none' }
  | { kind: 'menu' }
  | { kind: 'cart' }
  | { kind: 'search' }
  | { kind: 'account' }
  | { kind: 'film' }
  | { kind: 'product'; product: Product; finish: FinishId };

const NONE: Overlay = { kind: 'none' };

export function App() {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [overlay, setOverlay] = useState<Overlay>(NONE);

  useEffect(() => saveCart(items), [items]);
  useEffect(() => initScrollMotion(), []);

  // Global search shortcut (Cmd/Ctrl+K or '/' when not typing in a field).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOverlay((prev) => (prev.kind === 'search' ? NONE : { kind: 'search' }));
      } else if (
        event.key === '/' &&
        overlay.kind === 'none' &&
        !(
          event.target instanceof HTMLElement &&
          (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))
        )
      ) {
        event.preventDefault();
        setOverlay({ kind: 'search' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [overlay.kind]);

  const close = useCallback(() => setOverlay(NONE), []);
  const openMenu = useCallback(() => setOverlay({ kind: 'menu' }), []);
  const openSearch = useCallback(() => setOverlay({ kind: 'search' }), []);
  const openAccount = useCallback(() => setOverlay({ kind: 'account' }), []);
  const openCart = useCallback(() => setOverlay({ kind: 'cart' }), []);
  const openFilm = useCallback(() => setOverlay({ kind: 'film' }), []);
  const inspect = useCallback(
    (product: Product, finish: FinishId) => setOverlay({ kind: 'product', product, finish }),
    [],
  );

  const handleAdd = useCallback((productId: string, finish: FinishId) => {
    setItems((prev) => addToCart(prev, productId, finish));
    setOverlay({ kind: 'cart' });
  }, []);

  const { count } = cartTotals(items);

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Hero onOpenFilm={openFilm} />

      <div className="relative z-10 bg-canvas">
        <Navbar
          cartCount={count}
          menuOpen={overlay.kind === 'menu'}
          onOpenMenu={openMenu}
          onCloseMenu={close}
          onOpenSearch={openSearch}
          onOpenAccount={openAccount}
          onOpenCart={openCart}
        />

        <main id="main">
          <ProductGrid onAdd={handleAdd} onInspect={inspect} onOpenSearch={openSearch} />
          <Ecosystem />
          <Stories />
          <PressRow />
          <Guarantees />
          <Materials onOpenSearch={openSearch} />
        </main>

        <Footer onOpenSearch={openSearch} onOpenAccount={openAccount} />
      </div>

      <CartDrawer
        open={overlay.kind === 'cart'}
        items={items}
        onClose={close}
        onStep={(key, delta) => setItems((prev) => stepCartQty(prev, key, delta))}
        onRemove={(key) => setItems((prev) => removeFromCart(prev, key))}
        onClear={() => setItems([])}
      />

      <SearchDialog
        open={overlay.kind === 'search'}
        onClose={close}
        onInspect={inspect}
        onAdd={handleAdd}
      />

      <ProductDialog
        key={overlay.kind === 'product' ? `${overlay.product.id}__${overlay.finish}` : 'closed'}
        product={overlay.kind === 'product' ? overlay.product : null}
        initialFinish={overlay.kind === 'product' ? overlay.finish : 'walnut'}
        onClose={close}
        onAdd={handleAdd}
      />

      <FilmDialog key={overlay.kind === 'film' ? 'open' : 'closed'} open={overlay.kind === 'film'} onClose={close} />

      <AccountDialog open={overlay.kind === 'account'} onClose={close} />
    </div>
  );
}
