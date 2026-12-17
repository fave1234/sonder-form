export function AnnouncementBar() {
  return (
    <div
      role="region"
      aria-label="Store announcement"
      className="bg-forest text-canvas"
    >
      <div className="container-sf flex min-h-10 items-center justify-center py-2 text-center">
        <p className="text-[12.5px] font-medium tracking-[0.03em] text-canvas/95 sm:text-[13px]">
          Free shipping on orders over $150 <span aria-hidden="true" className="mx-2 opacity-60">•</span> 30-day in-home trial
        </p>
      </div>
    </div>
  );
}
