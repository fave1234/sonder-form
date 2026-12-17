import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Shop System', href: '#ecosystem' },
  { label: 'Desk Shelves', href: '#bestsellers' },
  { label: 'Accessories', href: '#bestsellers' },
  { label: 'About', href: '#craftsmanship' },
];

export function Navbar({
  cartCount,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? 'border-border bg-canvas/82 shadow-[0_2px_16px_rgba(27,26,23,0.04)] backdrop-blur-md'
            : 'border-border/60 bg-canvas/95 backdrop-blur-xs'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto grid h-[68px] w-full max-w-[1248px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:h-[72px] sm:px-6"
        >
          {/* Left: Hamburger (mobile/tablet) + Desktop navigation */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="-ml-2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-ink transition-colors hover:bg-ink/5 hover:text-walnut lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>

            <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="whitespace-nowrap py-2 text-[13.5px] font-medium tracking-[0.01em] text-ink/85 transition-colors duration-200 hover:text-walnut xl:text-[14px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Center: Wordmark */}
          <a
            href="#top"
            className="font-editorial justify-self-center whitespace-nowrap px-2 py-2 text-[15px] font-medium tracking-[0.16em] text-ink uppercase transition-colors hover:text-walnut sm:text-[17px] sm:tracking-[0.22em]"
          >
            SONDER FORM
          </a>

          {/* Right: Utility icons */}
          <div className="-mr-2 flex items-center justify-end gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search catalog"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-ink transition-colors hover:bg-ink/5 hover:text-walnut"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account"
              className="hidden h-11 w-11 items-center justify-center rounded-[4px] text-ink transition-colors hover:bg-ink/5 hover:text-walnut sm:inline-flex"
            >
              <User className="h-[19px] w-[19px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-ink transition-colors hover:bg-ink/5 hover:text-walnut"
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.6} />
              <span
                aria-live="polite"
                className={`absolute top-1.5 right-1.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[10px] font-semibold leading-none transition-colors duration-200 ${
                  cartCount > 0
                    ? 'bg-forest text-white'
                    : 'bg-border text-ink'
                }`}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile slide-over navigation drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          id="mobile-nav-drawer"
        >
          <div
            className="animate-fade-in fixed inset-0 bg-ink/35 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-slide-in-left relative flex h-full w-full max-w-[340px] flex-col bg-canvas shadow-2xl">
            <div className="flex h-[68px] items-center justify-between border-b border-border px-6">
              <span className="font-editorial text-[15px] font-medium tracking-[0.18em] text-ink uppercase">
                SONDER FORM
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-ink transition-colors hover:bg-ink/5 hover:text-walnut"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8">
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-editorial flex min-h-12 items-center border-b border-border/70 py-3 text-[24px] font-medium text-ink transition-colors hover:text-walnut"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAccount();
                  }}
                  className="flex min-h-11 w-full items-center gap-3 rounded-[4px] px-1 text-left text-[15px] font-medium text-ink transition-colors hover:text-walnut"
                >
                  <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  <span>Account &amp; Orders</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSearch();
                  }}
                  className="flex min-h-11 w-full items-center gap-3 rounded-[4px] px-1 text-left text-[15px] font-medium text-ink transition-colors hover:text-walnut"
                >
                  <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  <span>Search the Collection</span>
                </button>
              </div>
            </div>

            <div className="border-t border-border px-6 py-6">
              <p className="font-editorial text-[14px] text-muted italic">
                Engineered for focus. Designed for life.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
