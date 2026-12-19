import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Search, User, X } from 'lucide-react';
import { Dialog } from './Dialog';

interface NavbarProps {
  cartCount: number;
  menuOpen: boolean;
  onOpenMenu: () => void;
  onCloseMenu: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

const LINKS = [
  { label: 'Objects', href: '#objects' },
  { label: 'System', href: '#system' },
  { label: 'Stories', href: '#stories' },
  { label: 'Craft', href: '#craft' },
];

export function Navbar({
  cartCount,
  menuOpen,
  onOpenMenu,
  onCloseMenu,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
}: NavbarProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const sync = () => setStuck((ref.current?.getBoundingClientRect().top ?? 1) <= 1);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  return (
    <>
      <header
        ref={ref}
        className={`sticky top-0 z-40 border-b border-line-subtle bg-canvas transition-colors duration-instant ${
          stuck ? 'nav-stuck' : ''
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-line-subtle">
          <div className="scroll-progress h-full w-full bg-accent" />
        </div>
        <nav aria-label="Primary" className="frame flex min-h-[56px] items-center justify-between gap-[var(--space-3)]">
          <div className="flex items-center gap-[var(--space-1)]">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="-ml-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center transition-colors duration-instant hover:bg-strong lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <a
              href="#top"
              className="inline-flex min-h-11 items-center px-[var(--space-1)] py-[var(--space-1)] text-sm font-semibold tracking-[-0.03em] transition-colors duration-instant hover:bg-strong"
            >
              sonder form
            </a>
          </div>

          <div className="flex items-center gap-[var(--space-4)]">
            <ul className="hidden items-center gap-[var(--space-4)] lg:flex">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center px-[var(--space-1)] text-sm transition-colors duration-instant hover:bg-strong"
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
                className="inline-flex min-h-11 min-w-11 items-center justify-center transition-colors duration-instant hover:bg-strong"
              >
                <Search className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenAccount}
                aria-label="Sign in"
                className="hidden min-h-11 min-w-11 items-center justify-center transition-colors duration-instant hover:bg-strong sm:inline-flex"
              >
                <User className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                className="inline-flex min-h-11 items-center gap-[var(--space-1)] px-[var(--space-2)] text-sm font-medium transition-colors duration-instant hover:bg-strong"
              >
                <span>Bag</span>
                <span
                  aria-live="polite"
                  className={`inline-flex h-5 min-w-5 items-center justify-center border px-1 text-xs font-semibold tabular-nums ${
                    cartCount > 0 ? 'border-line bg-accent text-inverse' : 'border-line-subtle bg-strong'
                  }`}
                >
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      <Dialog open={menuOpen} align="left" label="Navigation" onClose={onCloseMenu}>
        <div className="flex h-full w-[min(340px,100vw)] flex-col border-r border-line bg-canvas">
          <div className="flex min-h-[56px] items-center justify-between border-b border-line px-[var(--space-3)]">
            <span className="text-sm font-semibold tracking-[-0.03em]">sonder form</span>
            <button
              type="button"
              onClick={onCloseMenu}
              aria-label="Close menu"
              className="-mr-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center hover:bg-strong"
            >
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <ul className="flex-1 px-[var(--space-3)] py-[var(--space-4)]">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={onCloseMenu}
                  className="flex min-h-[52px] items-center justify-between border-b border-line-subtle text-lg font-medium uppercase hover:bg-strong"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-[var(--space-2)] border-t border-line p-[var(--space-3)]">
            <button
              type="button"
              onClick={onOpenSearch}
              className="btn btn-ghost w-full justify-between"
            >
              Search
              <Search className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              className="btn btn-primary w-full justify-between"
            >
              Sign in
              <User className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Dialog>
    </>
  );
}
