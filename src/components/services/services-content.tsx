"use client";

import Link from "next/link";
import { ArrowRight, Camera, Check, Minus } from "lucide-react";
import { SERVICES, PRICING_TIERS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { FadeIn, Parallax } from "@/components/motion/reveal";
import { TiltCard, MagneticButton } from "@/components/motion/interactive";
import { SplitTextReveal } from "@/components/motion/split-text";
import { cn } from "@/lib/utils";

const COMPARISON: { feature: string; values: (string | boolean)[] }[] = [
  { feature: "Coverage", values: ["2–3 hours", "Full day", "Multi-day"] },
  { feature: "Photographers", values: ["1", "2", "Lead + second"] },
  { feature: "Edited images", values: ["50", "250+", "Unlimited selects"] },
  { feature: "Online gallery", values: [true, true, true] },
  { feature: "Highlight film", values: [false, true, true] },
  { feature: "Pre-shoot consultation", values: [false, true, true] },
  { feature: "Drone coverage", values: [false, false, true] },
  { feature: "Custom album design", values: [false, false, true] },
  { feature: "Regional travel included", values: [false, false, true] },
];

export function ServicesContent() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-36 pb-20 text-center sm:px-6 md:pt-44">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Services</p>
        </FadeIn>
        <SplitTextReveal
          text="Crafted for Every Story"
          as="h1"
          className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1] tracking-tight md:text-7xl"
        />
        <FadeIn delay={0.3}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            From intimate ceremonies to global campaigns — every commission is approached with the
            same cinematic eye, refined light, and quiet discretion.
          </p>
        </FadeIn>
      </section>

      {/* Service cards */}
      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <FadeIn key={s.slug} delay={0.06 * i}>
              <TiltCard className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-8 transition duration-500 hover:border-gold/60 hover:shadow-[0_0_50px_-20px_rgba(212,175,55,0.35)]">
                  <div className="flex items-center justify-between">
                    <Camera className="h-6 w-6 text-gold" />
                    <span className="font-display text-4xl text-muted/30 transition group-hover:text-gold/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
                  <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      From{" "}
                      <span className="font-display text-xl normal-case tracking-normal text-gold">
                        ${s.priceFrom.toLocaleString()}
                      </span>
                    </p>
                    <Link
                      href="/book"
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-foreground transition hover:text-gold"
                    >
                      Enquire <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
          <FadeIn className="text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Investment</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">Collections</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted">
              Three thoughtfully composed packages. Every collection can be tailored — begin with the
              one closest to your vision.
            </p>
          </FadeIn>

          <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier, i) => {
              const featured = "featured" in tier && tier.featured;
              return (
                <FadeIn key={tier.name} delay={0.1 * i} className="h-full">
                  <div
                    className={cn(
                      "relative flex h-full flex-col rounded-3xl border p-10 transition duration-500",
                      featured
                        ? "border-gold bg-ink text-background shadow-[0_0_80px_-30px_rgba(212,175,55,0.5)] dark:bg-card dark:text-foreground lg:-my-4 lg:py-14"
                        : "border-border bg-card hover:border-gold/50"
                    )}
                  >
                    {featured && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-ink">
                        Most Booked
                      </span>
                    )}
                    <p
                      className={cn(
                        "text-xs uppercase tracking-[0.3em]",
                        featured ? "text-gold" : "text-muted"
                      )}
                    >
                      {tier.name}
                    </p>
                    <p className="mt-6 font-display text-6xl">
                      ${tier.price.toLocaleString()}
                      <span className={cn("ml-2 text-base", featured ? "text-background/60 dark:text-muted" : "text-muted")}>
                        from
                      </span>
                    </p>
                    <p className={cn("mt-4 text-sm leading-relaxed", featured ? "text-background/70 dark:text-muted" : "text-muted")}>
                      {tier.description}
                    </p>
                    <ul className="mt-8 flex-1 space-y-3">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span className={featured ? "text-background/85 dark:text-foreground/85" : ""}>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10">
                      <Button
                        asChild
                        variant={featured ? "gold" : "outline"}
                        size="lg"
                        className="w-full"
                      >
                        <Link href="/book">Reserve {tier.name}</Link>
                      </Button>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="mx-auto max-w-5xl px-4 py-28 sm:px-6">
        <FadeIn className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Compare</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">What&apos;s Included</h2>
        </FadeIn>

        <FadeIn delay={0.15} className="mt-14 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-5 text-left text-xs font-normal uppercase tracking-[0.25em] text-muted">
                  Feature
                </th>
                {PRICING_TIERS.map((t) => (
                  <th
                    key={t.name}
                    className={cn(
                      "px-6 py-5 text-center font-display text-xl font-normal",
                      "featured" in t && t.featured && "text-gold"
                    )}
                  >
                    {t.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.feature} className="border-b border-border last:border-0">
                  <td className="px-6 py-4 text-muted">{row.feature}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className="px-6 py-4 text-center">
                      {typeof v === "boolean" ? (
                        v ? (
                          <Check className="mx-auto h-4 w-4 text-gold" />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-muted/40" />
                        )
                      ) : (
                        <span>{v}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6">
        <Parallax offset={30} className="rounded-3xl">
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-20 text-center text-background dark:bg-card dark:text-foreground">
            <div className="grain" />
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Limited dates each season</p>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl md:text-6xl">
              Ready to reserve your date?
            </h2>
            <div className="mt-10">
              <MagneticButton>
                <Button asChild variant="gold" size="lg">
                  <Link href="/book">
                    Book a Session <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </MagneticButton>
            </div>
          </div>
        </Parallax>
      </section>
    </div>
  );
}
