import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { SERVICES } from "@/lib/constants";
import { FadeIn, ImageReveal, Parallax } from "@/components/motion/reveal";
import { SplitTextReveal } from "@/components/motion/split-text";
import {
  AnimatedCounter,
  MagneticButton,
  Marquee,
  TiltCard,
} from "@/components/motion/interactive";
import { Button } from "@/components/ui/button";

export type HomeTestimonial = {
  id: string;
  name: string;
  role: string | null;
  avatarUrl: string | null;
  rating: number;
  quote: string;
};

export type HomePost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  coverUrl: string | null;
  publishedAt: Date | null;
  readingTime: number;
};

const STATS = [
  { value: 12, suffix: "+", label: "Years of Craft" },
  { value: 480, suffix: "+", label: "Projects Delivered" },
  { value: 38, suffix: "", label: "Awards & Features" },
  { value: 96, suffix: "%", label: "Clients Returning" },
];

export function HomeSections({
  bio,
  testimonials,
  posts,
}: {
  bio: string;
  testimonials: HomeTestimonial[];
  posts: HomePost[];
}) {
  return (
    <>
      {/* ——— About teaser ——— */}
      <section className="relative overflow-hidden py-28 md:py-40">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 md:px-16">
          <div>
            <FadeIn>
              <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">
                The Photographer
              </p>
            </FadeIn>
            <SplitTextReveal
              as="h2"
              text="Light, shadow, and the stories in between."
              className="font-display text-4xl font-medium leading-[1.1] md:text-6xl"
            />
            <FadeIn delay={0.2}>
              <p className="mt-8 max-w-xl leading-relaxed text-muted">{bio}</p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="mt-10">
                <MagneticButton>
                  <Button asChild variant="outline">
                    <Link href="/about" data-cursor="About">
                      More About Me
                    </Link>
                  </Button>
                </MagneticButton>
              </div>
            </FadeIn>

            <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
              {STATS.map((stat) => (
                <FadeIn key={stat.label}>
                  <p className="font-display text-4xl font-medium text-gold md:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">
                    {stat.label}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>

          <Parallax offset={50} className="rounded-sm">
            <ImageReveal>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                <Image
                  src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?q=80&w=1600&auto=format&fit=crop"
                  alt="Muhammad Haider behind the camera"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </Parallax>
        </div>
      </section>

      {/* ——— Gold marquee divider ——— */}
      <Marquee className="border-y border-border py-6" speed={35}>
        {SERVICES.map((service) => (
          <span
            key={service.slug}
            className="flex items-center gap-8 whitespace-nowrap font-display text-2xl italic text-muted md:text-3xl"
          >
            {service.title}
            <span className="text-gold not-italic">✦</span>
          </span>
        ))}
      </Marquee>

      {/* ——— Services strip ——— */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-16">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <div>
              <FadeIn>
                <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">
                  Services
                </p>
              </FadeIn>
              <SplitTextReveal
                as="h2"
                text="What I create"
                className="font-display text-4xl font-medium md:text-6xl"
              />
            </div>
            <FadeIn>
              <MagneticButton>
                <Button asChild variant="link">
                  <Link href="/services" data-cursor="Services">
                    All Services &rarr;
                  </Link>
                </Button>
              </MagneticButton>
            </FadeIn>
          </div>

          <div>
            {SERVICES.map((service, i) => (
              <FadeIn key={service.slug} delay={i * 0.05}>
                <Link
                  href="/services"
                  data-cursor="Explore"
                  className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-6 border-t border-border py-7 transition-colors last:border-b hover:bg-muted-bg/60 md:grid-cols-[80px_1fr_2fr_auto] md:gap-10 md:px-4"
                >
                  <span className="text-xs tracking-[0.2em] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl font-medium transition-colors duration-300 group-hover:text-gold md:text-3xl">
                    {service.title}
                  </h3>
                  <p className="hidden text-sm leading-relaxed text-muted md:block">
                    {service.description}
                  </p>
                  <span className="text-xs uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-gold">
                    From ${service.priceFrom.toLocaleString()}
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Testimonial marquee ——— */}
      {testimonials.length > 0 && (
        <section className="overflow-hidden border-y border-border bg-muted-bg/40 py-24 md:py-32">
          <div className="mb-14 px-6 text-center md:px-16">
            <FadeIn>
              <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">
                Kind Words
              </p>
            </FadeIn>
            <SplitTextReveal
              as="h2"
              text="Stories from clients"
              className="font-display text-4xl font-medium md:text-6xl"
            />
          </div>

          <Marquee speed={55}>
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="w-[320px] shrink-0 rounded-sm border border-border bg-card p-8 md:w-[400px]"
              >
                <p className="mb-5 tracking-[0.3em] text-gold" aria-label={`${t.rating} out of 5 stars`}>
                  {"★".repeat(Math.min(Math.max(t.rating, 0), 5))}
                </p>
                <p className="font-display text-lg italic leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-4">
                  {t.avatarUrl && (
                    <Image
                      src={t.avatarUrl}
                      alt={t.name}
                      width={44}
                      height={44}
                      className="rounded-full object-cover"
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    {t.role && <p className="text-xs text-muted">{t.role}</p>}
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
        </section>
      )}

      {/* ——— Latest journal posts ——— */}
      {posts.length > 0 && (
        <section className="py-28 md:py-36">
          <div className="mx-auto max-w-7xl px-6 md:px-16">
            <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
              <div>
                <FadeIn>
                  <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">
                    Journal
                  </p>
                </FadeIn>
                <SplitTextReveal
                  as="h2"
                  text="Latest stories"
                  className="font-display text-4xl font-medium md:text-6xl"
                />
              </div>
              <FadeIn>
                <MagneticButton>
                  <Button asChild variant="link">
                    <Link href="/blog" data-cursor="Journal">
                      Read the Journal &rarr;
                    </Link>
                  </Button>
                </MagneticButton>
              </FadeIn>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {posts.map((post, i) => (
                <FadeIn key={post.id} delay={i * 0.12}>
                  <TiltCard>
                    <Link
                      href={`/blog/${post.slug}`}
                      data-cursor="Read"
                      className="group block"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-muted-bg">
                        {post.coverUrl && (
                          <Image
                            src={post.coverUrl}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                        )}
                      </div>
                      <div className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-muted">
                        {post.publishedAt && (
                          <span>{format(post.publishedAt, "MMM d, yyyy")}</span>
                        )}
                        <span className="h-px w-6 bg-gold" />
                        <span>{post.readingTime} min read</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-medium leading-snug transition-colors duration-300 group-hover:text-gold">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                          {post.excerpt}
                        </p>
                      )}
                    </Link>
                  </TiltCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——— Final CTA ——— */}
      <section className="relative overflow-hidden border-t border-border py-32 md:py-48">
        <div className="grain" />
        <div className="relative mx-auto max-w-5xl px-6 text-center md:px-16">
          <FadeIn>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-gold">
              Limited bookings each season
            </p>
          </FadeIn>
          <SplitTextReveal
            as="h2"
            text="Let us craft something timeless together"
            className="font-display text-5xl font-medium leading-[1.05] md:text-7xl"
          />
          <FadeIn delay={0.3}>
            <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <MagneticButton>
                <Button asChild variant="gold" size="lg">
                  <Link href="/book" data-cursor="Book">
                    Book Your Session
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact" data-cursor="Say Hi">
                    Get in Touch
                  </Link>
                </Button>
              </MagneticButton>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
