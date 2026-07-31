"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/reveal";
import { Marquee, MagneticButton } from "@/components/motion/interactive";
import { SplitTextReveal } from "@/components/motion/split-text";

type TestimonialItem = {
  id: string;
  name: string;
  role: string | null;
  avatarUrl: string | null;
  rating: number;
  quote: string;
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating ? "h-3.5 w-3.5 fill-gold text-gold" : "h-3.5 w-3.5 text-muted/40"
          }
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: TestimonialItem }) {
  return (
    <figure className="flex w-[340px] shrink-0 flex-col justify-between rounded-2xl border border-border bg-card p-7 transition duration-500 hover:border-gold/50 sm:w-[420px]">
      <div>
        <Stars rating={t.rating} />
        <blockquote className="mt-5 text-sm leading-relaxed text-muted">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
      </div>
      <figcaption className="mt-7 flex items-center gap-4 border-t border-border pt-5">
        {t.avatarUrl ? (
          <Image
            src={t.avatarUrl}
            alt={t.name}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-muted-bg font-display text-lg text-gold">
            {t.name.charAt(0)}
          </span>
        )}
        <div>
          <p className="font-display text-lg leading-tight">{t.name}</p>
          {t.role && (
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{t.role}</p>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

export function TestimonialsContent({ testimonials }: { testimonials: TestimonialItem[] }) {
  const rowOne = testimonials.filter((_, i) => i % 2 === 0);
  const rowTwo = testimonials.filter((_, i) => i % 2 === 1);

  return (
    <div className="overflow-hidden pb-28">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-36 pb-20 text-center sm:px-6 md:pt-44">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Testimonials</p>
        </FadeIn>
        <SplitTextReveal
          text="Kind Words, Kept Forever"
          as="h1"
          className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1] tracking-tight md:text-7xl"
        />
        <FadeIn delay={0.3}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            Brides and grooms, creative directors, and brand founders — the people behind the
            commissions, in their own words.
          </p>
        </FadeIn>
      </section>

      {/* Marquee rows */}
      <section className="space-y-8">
        {testimonials.length === 0 ? (
          <p className="text-center text-sm text-muted">Testimonials coming soon.</p>
        ) : (
          <>
            <FadeIn>
              <Marquee speed={60} className="py-2">
                {(rowOne.length ? rowOne : testimonials).map((t) => (
                  <TestimonialCard key={t.id} t={t} />
                ))}
              </Marquee>
            </FadeIn>
            {rowTwo.length > 0 && (
              <FadeIn delay={0.15}>
                <Marquee speed={70} reverse className="py-2">
                  {rowTwo.map((t) => (
                    <TestimonialCard key={t.id} t={t} />
                  ))}
                </Marquee>
              </FadeIn>
            )}
          </>
        )}
      </section>

      {/* CTA */}
      <section className="mx-auto mt-28 max-w-3xl px-4 text-center sm:px-6">
        <FadeIn>
          <p className="font-display text-3xl md:text-4xl">
            The next story could be yours.
          </p>
          <div className="mt-8">
            <MagneticButton>
              <Button asChild variant="gold" size="lg">
                <Link href="/book">
                  Book a Session <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </MagneticButton>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
