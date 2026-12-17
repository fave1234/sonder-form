import { Check, Star } from 'lucide-react';
import { REVIEWS } from '../data/catalog';
import { Reveal } from './Reveal';

export function Reviews() {
  return (
    <section
      id="reviews"
      className="border-t border-border/70 bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="container-sf">
        <Reveal>
          <div className="mx-auto max-w-[580px] text-center">
            <p className="text-[12px] font-semibold tracking-[0.16em] text-walnut uppercase">
              FROM THE STUDIO LEDGER
            </p>
            <h2 className="font-editorial mt-2.5 text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[40px] lg:leading-[1.14]">
              Trusted in quiet workspaces.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.id} delayMs={index * 80} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-[8px] border border-border bg-surface p-7 sm:p-8">
                <div>
                  <div
                    className="flex items-center gap-1"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-walnut text-walnut"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-5 text-[15.5px] leading-[1.7] text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-7 border-t border-border/80 pt-5">
                  <p className="font-editorial text-[18px] font-medium text-ink">
                    {review.author}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted">
                    <span className="inline-flex items-center gap-1 font-medium text-forest">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                      Verified Buyer
                    </span>
                    <span aria-hidden="true" className="text-border">•</span>
                    <span>{review.product}</span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
