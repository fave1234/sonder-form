# Sonder Form

Responsive storefront for modular walnut and aluminum desk systems, built with React, TypeScript, Vite, and Tailwind CSS v4.

## Commands

```bash
npm run dev      # Start Vite dev server on 0.0.0.0:5173
npm run build    # Type-check (tsc -b) and build production bundle to dist/
npm run verify   # Build and run catalog, cart, CSS token, contrast, and SSR checks
npm run preview  # Serve dist/ locally on 0.0.0.0:4173
```

## Structure

- `src/index.css` — All semantic tokens (colors, typography, spacing, motion) and UI primitives; category pills and finish swatches are circular by design. Never place raw hex values in `.ts`/`.tsx` files.
- `src/data/catalog.ts` — Single source of truth for products, finishes, system callout pins, stories, press names, and film frames.
- `src/lib/store.ts` — Pure cart helpers, `localStorage` persistence, currency formatting, and email validation.
- `src/lib/scroll.ts` — Smooth wheel scrolling (Lenis, native touch untouched) and scroll-linked `--p` / `--page-p` parallax tracking; disabled under `prefers-reduced-motion: reduce` and paused while a `Dialog` is open.
- `src/App.tsx` — Page composition, persisted cart state, global search shortcut (`⌘K` / `Ctrl+K` / `/`), and a single discriminated-union `Overlay` state so at most one modal or drawer is open at a time.
- `src/components/Dialog.tsx` — Shared accessible modal/drawer handling `Escape`, backdrop click, body scroll lock, and focus restoration.
- `src/components/FinishPicker.tsx` — Shared `radiogroup` finish selector (`swatch` and `chip` variants).
- `src/components/Sections.tsx` — Stateless editorial bands (`Hero`, `Stories`, `PressRow`, `Guarantees`, `Materials`).
- `src/components/{Navbar,ProductGrid,Ecosystem,Footer}.tsx` — Interactive page sections.
- `src/components/{CartDrawer,SearchDialog,ProductDialog,FilmDialog,AccountDialog}.tsx` — Overlays built on `Dialog`.
- `public/images/` — Editorial and studio photography (18 files, all actively referenced).
