import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Search, User, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Shop System', href: '#bestsellers' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'About', href: '#craftsmanship' },
  { label: 'Contact', href: '#footer' },
];

export function Navbar({
  cartCount,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
}: NavbarProps) {
  const headerRef = useRef<HTMLElement | null>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateStuck = () => {
      const node = headerRef.current;
      if (!node) return;
      setIsStuck(node.getBoundingClientRect().top <= 1);
    };
    updateStuck();
    window.addEventListener('scroll', updateStuck, { passive: true });
    window.addEventListener('resize', updateStuck, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateStuck);
      window.removeEventListener('resize', updateStuck);
    };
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
        ref={headerRef}
        className={`sticky top-0 z-40 border-b border-line-subtle bg-canvas transition-colors duration-instant ${
          isStuck ? 'sf-nav-stuck' : ''
        }`}
      >
        <nav
          aria-label="Primary"
          className="sf-frame flex min-h-[56px] items-center justify-between gap-[var(--space-3)]"
        >
          {/* Left: Mobile trigger + brand mark + subtle shipping notice */}
          <div className="flex min-w-0 items-center gap-[var(--space-2)]">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="-ml-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <a
              href="#top"
              className="shrink-0 py-[var(--space-1)] text-sm font-semibold tracking-[-0.03em] text-primary transition-colors duration-instant hover:bg-accent"
            >
              sonder form
            </a>

            <p
              role="region"
              aria-label="Store announcement"
              className="hidden truncate border-l border-line-subtle pl-[var(--space-2)] text-xs font-medium tracking-[0.04em] text-muted-ink uppercase xl:block"
            >
              Free shipping over $150 · 30-day in-home trial
            </p>
          </div>

          {/* Right: Clean horizontal navigation + utility actions */}
          <div className="flex items-center gap-[var(--space-3)] lg:gap-[var(--space-4)]">
            <ul className="hidden items-center gap-[var(--space-4)] lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center whitespace-nowrap px-[var(--space-1)] text-sm font-normal text-primary transition-colors duration-instant hover:bg-accent active:bg-primary active:text-secondary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-[var(--space-1)] border-line-subtle lg:border-l lg:pl-[var(--space-3)]">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search catalog"
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent active:bg-primary active:text-secondary"
              >
                <Search className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenAccount}
                aria-label="Account"
                className="hidden min-h-11 min-w-11 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent active:bg-primary active:text-secondary sm:inline-flex"
              >
                <User className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                className="inline-flex min-h-11 items-center gap-[var(--space-1)] px-[var(--space-2)] text-sm font-medium text-primary transition-colors duration-instant hover:bg-accent active:bg-primary active:text-secondary"
              >
                <span>Bag</span>
                <span
                  aria-live="polite"
                  className={`inline-flex h-5 min-w-5 items-center justify-center border px-1 text-xs font-semibold tabular-nums transition-colors duration-instant ${
                    cartCount > 0
                      ? 'border-line bg-accent text-primary'
                      : 'border-line-subtle bg-strong text-primary'
                  }`}
                >
                  {cartCount}
                </span>
              </button>
            </div>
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
            className="sf-backdrop-soft animate-fade-in fixed inset-0"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-slide-in-left relative flex h-full w-full max-w-[360px] flex-col border-r border-line bg-canvas">
            <div className="flex min-h-[56px] items-center justify-between border-b border-line px-[var(--space-3)]">
              <span className="text-sm font-semibold tracking-[-0.03em] text-primary">
                sonder form
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="-mr-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent"
              >
                <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-line-subtle bg-strong px-[var(--space-3)] py-[var(--space-2)]">
              <p className="text-xs font-medium tracking-[0.04em] text-primary uppercase">
                Free shipping over $150 · 30-day in-home trial
              </p>
            </div>

            <div className="flex-1 overflow-y-auto px-[var(--space-3)] py-[var(--space-4)]">
              <ul>
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[52px] items-center justify-between border-b border-line-subtle text-lg font-medium tracking-[-0.01em] text-primary uppercase transition-colors duration-instant hover:bg-accent hover:px-[var(--space-2)]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-[var(--space-6)] flex flex-col gap-[var(--space-2)]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSearch();
                  }}
                  className="sf-btn sf-btn-secondary w-full justify-between"
                >
                  <span>Search the Collection</span>
                  <Search className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAccount();
                  }}
                  className="sf-btn sf-btn-primary w-full justify-between"
                >
                  <span>Account &amp; Orders</span>
                  <User className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="border-t border-line px-[var(--space-3)] py-[var(--space-3)]">
              <p className="text-xs font-medium tracking-[0.04em] text-muted-ink uppercase">
                Engineered for focus. Designed for life.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
