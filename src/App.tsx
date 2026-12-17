import { useCallback, useMemo, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { BestsellersGrid } from './components/BestsellersGrid';
import { BrandIntro } from './components/BrandIntro';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Craftsmanship } from './components/Craftsmanship';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ModularEcosystem } from './components/ModularEcosystem';
import { Navbar } from './components/Navbar';
import { ProductFilmModal } from './components/ProductFilmModal';
import { ProductQuickView } from './components/ProductQuickView';
import { Reviews } from './components/Reviews';
import { SearchModal } from './components/SearchModal';
import { SocialProofBar } from './components/SocialProofBar';
import { TrustBadges } from './components/TrustBadges';
import type { FinishId, Product } from './data/catalog';

export function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [filmOpen, setFilmOpen] = useState(false);
  const [quickView, setQuickView] = useState<{
    product: Product;
    finish: FinishId;
  } | null>(null);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const handleAddToBag = useCallback((product: Product, finish: FinishId) => {
    const key = `${product.id}__${finish}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { key, product, finish, quantity: 1 }];
    });
    setCartOpen(true);
  }, []);

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-primary">
      <a href="#main-content" className="sf-skip-link">
        Skip to main content
      </a>

      {/* Full-bleed dark walnut hero with vertical right-edge wordmark */}
      <Hero onWatchFilm={() => setFilmOpen(true)} />

      {/* Sticky utility navigation bar anchored below hero */}
      <Navbar
        cartCount={cartCount}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="main-content">
        {/* Indented editorial statement ("We are Sonder Form") */}
        <BrandIntro />

        {/* Oversized 2x2 showcase grid with live finish swatches */}
        <BestsellersGrid
          onAddToBag={handleAddToBag}
          onQuickView={(product, finish) => setQuickView({ product, finish })}
          onOpenCatalog={() => setSearchOpen(true)}
        />

        {/* Full-width modular ecosystem diagram + 3-column module index */}
        <ModularEcosystem />

        {/* 3-column editorial stories & verified buyer notes */}
        <Reviews />

        {/* Indented press intro + monochrome logo row + hairline track */}
        <SocialProofBar />

        {/* Minimal 3-column guarantees strip */}
        <TrustBadges />

        {/* Full-bleed 50/50 split: macro photography left, stark black slab right */}
        <Craftsmanship onOpenCatalog={() => setSearchOpen(true)} />
      </main>

      {/* Architectural footer with flush acid-lime corner tile & monumental wordmark */}
      <Footer
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      {/* Interactive overlays */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product, finish) => setQuickView({ product, finish })}
        onAddToBag={handleAddToBag}
      />

      <ProductQuickView
        key={quickView ? `${quickView.product.id}__${quickView.finish}` : 'closed'}
        selection={quickView}
        onClose={() => setQuickView(null)}
        onAddToBag={handleAddToBag}
      />

      <ProductFilmModal
        open={filmOpen}
        onClose={() => setFilmOpen(false)}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
      />
    </div>
  );
}

export default App;
