"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, ImageReveal, Parallax } from "@/components/motion/reveal";
import { AnimatedCounter, Marquee, MagneticButton } from "@/components/motion/interactive";
import { SplitTextReveal } from "@/components/motion/split-text";

const PORTRAIT_URL =
  "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=1400&q=80";

const TIMELINE = [
  {
    year: "2014",
    title: "First Camera, First Obsession",
    text: "Picked up a secondhand film SLR in Lahore and spent a year photographing the old city at dawn.",
  },
  {
    year: "2016",
    title: "First Published Editorial",
    text: "A monochrome fashion series shot in an abandoned textile mill lands a six-page magazine feature.",
  },
  {
    year: "2018",
    title: "The Destination Years Begin",
    text: "First international wedding commission on the Amalfi Coast — the start of a passport full of stamps.",
  },
  {
    year: "2020",
    title: "Studio Practice, Refined",
    text: "Built a dedicated studio in Dubai and turned quiet lockdown months into a masterclass in light.",
  },
  {
    year: "2022",
    title: "Campaigns for Global Brands",
    text: "Commercial work expands into luxury hospitality, horology, and fashion houses across three continents.",
  },
  {
    year: "2024",
    title: "International Recognition",
    text: "Named among the year's top destination wedding photographers; work exhibited in Paris and Dubai.",
  },
  {
    year: "2025",
    title: "The Atelier Era",
    text: "Launched a white-glove atelier service — multi-day cinematic coverage with bespoke album design.",
  },
];

const AWARDS = [
  { year: "2025", title: "International Wedding Photographer of the Year — Finalist" },
  { year: "2024", title: "Fearless Awards — Triple Award Winner" },
  { year: "2024", title: "Hasselblad Masters — Portrait Shortlist" },
  { year: "2023", title: "Sony World Photography Awards — Commended, Editorial" },
  { year: "2022", title: "One Eyeland — Gold, Advertising Photography" },
  { year: "2021", title: "Prix de la Photographie Paris — Silver, Fashion" },
];

const BRANDS = [
  "Vogue",
  "Nike",
  "Four Seasons",
  "Rolex",
  "Net-a-Porter",
  "Harper's Bazaar",
  "Cartier",
  "Emirates",
  "Condé Nast Traveller",
  "Bulgari",
];

export function AboutContent({
  bio,
  stats,
}: {
  bio: string;
  stats: { years: number; shoots: number; awards: number; clients: number };
}) {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pt-36 pb-20 sm:px-6 md:pt-44">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="order-2 lg:order-1">
            <FadeIn>
              <p className="text-xs uppercase tracking-[0.35em] text-gold">The Photographer</p>
            </FadeIn>
            <SplitTextReveal
              text="Muhammad Haider"
              as="h1"
              className="mt-6 font-display text-6xl leading-[0.95] tracking-tight md:text-8xl"
            />
            <FadeIn delay={0.3}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{bio}</p>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">
                Based between Dubai and Lahore, available worldwide. Every commission begins with a
                conversation about light, place, and the story you want to keep.
              </p>
            </FadeIn>
            <FadeIn delay={0.45} className="mt-10 flex flex-wrap gap-4">
              <MagneticButton>
                <Button asChild variant="gold" size="lg">
                  <Link href="/book">
                    Book a Session <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </MagneticButton>
              <Button asChild variant="outline" size="lg">
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </FadeIn>
          </div>

          <div className="order-1 lg:order-2">
            <ImageReveal className="rounded-3xl">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                <Image
                  src={PORTRAIT_URL}
                  alt="Portrait of Muhammad Haider"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="grain" />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-4 py-16 sm:px-6 lg:grid-cols-4">
          {[
            { value: stats.years, suffix: "+", label: "Years of Craft" },
            { value: stats.shoots, suffix: "+", label: "Shoots Delivered" },
            { value: stats.awards, suffix: "", label: "Awards & Honors" },
            { value: stats.clients, suffix: "+", label: "Clients Worldwide" },
          ].map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.1} className="text-center">
              <p className="font-display text-5xl text-gold md:text-6xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-muted">{s.label}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">The Journey</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl">A Decade Behind the Lens</h2>
        </FadeIn>

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" />
          <div className="space-y-14">
            {TIMELINE.map((m, i) => (
              <FadeIn
                key={m.year}
                delay={0.05 * i}
                className={`relative flex flex-col gap-3 pl-12 md:w-1/2 md:pl-0 ${
                  i % 2 === 0
                    ? "md:pr-16 md:text-right"
                    : "md:ml-auto md:pl-16"
                }`}
              >
                <span
                  className={`absolute left-4 top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-gold ring-4 ring-background ${
                    i % 2 === 0 ? "md:left-auto md:right-0 md:translate-x-1/2" : "md:left-0 md:-translate-x-1/2"
                  }`}
                />
                <p className="font-display text-3xl text-gold">{m.year}</p>
                <p className="text-sm font-medium uppercase tracking-[0.2em]">{m.title}</p>
                <p className="text-sm leading-relaxed text-muted">{m.text}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <FadeIn>
              <p className="text-xs uppercase tracking-[0.35em] text-gold">Recognition</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl">Awards & Honors</h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                Selected distinctions from international juries in wedding, fashion, and commercial
                photography.
              </p>
            </FadeIn>
            <div>
              {AWARDS.map((a, i) => (
                <FadeIn
                  key={a.title}
                  delay={0.06 * i}
                  className="group flex items-center gap-5 border-b border-border py-5 first:border-t"
                >
                  <Award className="h-5 w-5 shrink-0 text-gold" />
                  <p className="flex-1 text-sm transition group-hover:text-gold">{a.title}</p>
                  <span className="font-display text-xl text-muted">{a.year}</span>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brands marquee */}
      <section className="py-24">
        <FadeIn className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-center text-xs uppercase tracking-[0.35em] text-muted">
            Trusted by brands & publications
          </p>
        </FadeIn>
        <div className="mt-12">
          <Marquee speed={45}>
            {BRANDS.map((b) => (
              <span
                key={b}
                className="whitespace-nowrap px-6 font-display text-4xl text-muted/70 transition hover:text-gold md:text-5xl"
              >
                {b}
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6">
        <Parallax offset={30} className="rounded-3xl">
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-20 text-center text-background dark:bg-card dark:text-foreground">
            <div className="grain" />
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Let&apos;s create together</p>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl md:text-6xl">
              Your story deserves cinematic light.
            </h2>
            <div className="mt-10">
              <MagneticButton>
                <Button asChild variant="gold" size="lg">
                  <Link href="/contact">
                    Start a Conversation <ArrowRight className="h-4 w-4" />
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
