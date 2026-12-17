import { ArrowUpRight, Star } from 'lucide-react';
import { REVIEWS } from '../data/catalog';
import { Reveal } from './Reveal';

export function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-canvas pb-[var(--space-section-md)] lg:pb-[var(--space-section-lg)]"
    >
      <div className="sf-frame">
        <Reveal>
          <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] text-primary uppercase">
            Sonder Stories
          </h2>
        </Reveal>

        <div className="mt-[var(--space-6)] grid grid-cols-1 gap-x-[var(--space-3)] gap-y-[var(--space-8)] md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.id} delayMs={index * 70} className="h-full">
              <figure className="group flex h-full flex-col justify-between">
                <div>
                  {/* Sharp 0px square editorial image */}
                  <div className="aspect-square overflow-hidden bg-strong">
                    <img
                      src={review.image}
                      alt={review.imageAlt}
                      width={1024}
                      height={1024}
                      className="h-full w-full object-cover object-center transition-transform duration-instant ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Uppercase title + rating */}
                  <div className="mt-[var(--space-2)] flex items-start justify-between gap-[var(--space-2)]">
                    <h3 className="text-sm leading-[19.6px] font-medium tracking-[0.015em] text-primary uppercase">
                      {review.headline}
                    </h3>
                    <div
                      className="mt-1 flex shrink-0 items-center gap-0.5 text-primary"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-2.5 w-2.5 fill-current"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="mt-[var(--space-1)] text-sm leading-[19.6px] text-muted-ink">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Bottom tag bar (Format Stories motif) */}
                <figcaption className="mt-[var(--space-3)] flex flex-wrap items-center justify-between gap-[var(--space-2)] border-t border-line-subtle pt-[var(--space-2)]">
                  <div className="flex flex-wrap items-center gap-[var(--space-1)]">
                    <span className="sf-tag sf-tag-accent">Verified Buyer</span>
                    <span className="sf-tag sf-tag-neutral">{review.city}</span>
                  </div>
                  <span className="text-xs font-medium text-muted-ink">
                    By {review.author}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Third-column aligned CTA (Format Furniture alignment) */}
        <div className="mt-[var(--space-8)] grid grid-cols-1 gap-[var(--space-3)] md:grid-cols-3">
          <div className="md:col-start-3">
            <a href="#bestsellers" className="sf-link-underline">
              <span>Shop Featured Pieces</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
