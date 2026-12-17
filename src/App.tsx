import { useCallback, useMemo, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { AnnouncementBar } from './components/AnnouncementBar';
import { BestsellersGrid } from './components/BestsellersGrid';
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
    <div className="min-h-screen bg-canvas text-ink">
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Sticky Navbar */}
      <Navbar
        cartCount={cartCount}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        {/* 3. Hero */}
        <Hero onWatchFilm={() => setFilmOpen(true)} />

        {/* 4. Social Proof Bar */}
        <SocialProofBar />

        {/* 5. Modular Ecosystem Feature */}
        <ModularEcosystem />

        {/* 6. Bestsellers Grid */}
        <BestsellersGrid
          onAddToBag={handleAddToBag}
          onQuickView={(product, finish) => setQuickView({ product, finish })}
        />

        {/* 7. Craftsmanship */}
        <Craftsmanship />

        {/* 8. Reviews */}
        <Reviews />

        {/* 9. Trust Badge Row */}
        <TrustBadges />
      </main>

      {/* 10. Footer */}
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
