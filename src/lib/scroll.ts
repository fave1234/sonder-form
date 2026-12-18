import Lenis from 'lenis';

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** 0 at the top of the page, 1 once the hero is completely covered by the rising sheet. */
export function heroProgress(scrollY: number, heroHeight: number): number {
  if (heroHeight <= 0) return 0;
  return clamp(scrollY / heroHeight, 0, 1);
}

/**
 * -1 as the element's top enters the bottom of the viewport,
 *  0 when its vertical center aligns with the viewport center,
 * +1 as its bottom exits the top of the viewport.
 */
export function viewProgress(top: number, height: number, viewportHeight: number): number {
  const span = viewportHeight + height;
  if (span <= 0) return 0;
  return clamp(((viewportHeight - top) / span) * 2 - 1, -1, 1);
}

/** 0 before entering the viewport from below, 1 once fully revealed or at page bottom. */
export function enterProgress(
  top: number,
  height: number,
  viewportHeight: number,
  atPageEnd = false,
): number {
  if (atPageEnd || height <= 0) return 1;
  const span = Math.min(Math.max(height, 220), Math.max(viewportHeight, 1));
  return clamp((viewportHeight - top) / span, 0, 1);
}

/** Overall document scroll progress in [0, 1]. */
export function pageProgress(scrollY: number, maxScroll: number): number {
  if (maxScroll <= 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

let activeLenis: Lenis | null = null;
const lastWritten = new WeakMap<Element, string>();

function setVar(el: HTMLElement, name: string, value: number) {
  const formatted = value.toFixed(4);
  const key = `${name}:${formatted}`;
  if (lastWritten.get(el) === key) return;
  lastWritten.set(el, key);
  el.style.setProperty(name, formatted);
}

/** Measure untransformed `[data-parallax]` anchors and write normalized `--p` CSS vars. */
export function syncParallax(scrollY = window.scrollY): void {
  if (typeof window === 'undefined') return;
  const root = document.documentElement;
  const vh = window.innerHeight || 1;
  const maxScroll = Math.max(0, root.scrollHeight - vh);
  const atPageEnd = maxScroll > 0 && scrollY >= maxScroll - 2;

  setVar(root, '--page-p', pageProgress(scrollY, maxScroll));

  for (const node of document.querySelectorAll<HTMLElement>('[data-parallax]')) {
    const mode = node.dataset.parallax;
    if (mode === 'hero') {
      const p = heroProgress(scrollY, node.offsetHeight);
      setVar(node, '--p', p);
      continue;
    }
    const rect = node.getBoundingClientRect();
    const p =
      mode === 'enter'
        ? enterProgress(rect.top, rect.height, vh, atPageEnd)
        : viewProgress(rect.top, rect.height, vh);
    setVar(node, '--p', p);
  }
}

/** Pause or resume smooth wheel inertia while a modal/drawer owns scrolling. */
export function setScrollLocked(locked: boolean): void {
  if (!activeLenis) return;
  if (locked) activeLenis.stop();
  else activeLenis.start();
}

/** Jump cleanly back to y = 0 (used when keyboard focus lands behind the rising curtain). */
export function scrollToTop(): void {
  if (typeof window === 'undefined') return;
  if (activeLenis) activeLenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, behavior: 'auto' });
}

/**
 * Starts weighted smooth wheel scrolling (Lenis) and synchronous parallax updates.
 * Native touch momentum stays untouched; reduced-motion disables both cleanly.
 */
export function initScrollMotion(): () => void {
  if (typeof window === 'undefined') return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return () => {};

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
    autoRaf: true,
    anchors: { offset: -64, force: true },
  });
  activeLenis = lenis;

  const onLenisScroll = ({ scroll }: { scroll: number }) => syncParallax(scroll);
  const onNativeSync = () => syncParallax(lenis.scroll);

  lenis.on('scroll', onLenisScroll);
  window.addEventListener('resize', onNativeSync, { passive: true });
  window.addEventListener('scroll', onNativeSync, { passive: true });

  const observer =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          lenis.resize();
          onNativeSync();
        })
      : null;
  observer?.observe(document.body);

  syncParallax(window.scrollY);

  return () => {
    observer?.disconnect();
    window.removeEventListener('resize', onNativeSync);
    window.removeEventListener('scroll', onNativeSync);
    lenis.off('scroll', onLenisScroll);
    lenis.destroy();
    if (activeLenis === lenis) activeLenis = null;
  };
}
