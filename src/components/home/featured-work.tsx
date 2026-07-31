import Image from "next/image";
import Link from "next/link";
import { FadeIn, ImageReveal, Parallax } from "@/components/motion/reveal";
import { SplitTextReveal } from "@/components/motion/split-text";
import { MagneticButton } from "@/components/motion/interactive";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type FeaturedProject = {
  id: string;
  title: string;
  slug: string;
  coverUrl: string;
  category: { name: string };
};

export function FeaturedWork({ projects }: { projects: FeaturedProject[] }) {
  if (projects.length === 0) return null;

  return (
    <section className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <div className="mb-20 flex flex-wrap items-end justify-between gap-6">
          <div>
            <FadeIn>
              <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">
                Portfolio
              </p>
            </FadeIn>
            <SplitTextReveal
              as="h2"
              text="Selected Work"
              className="font-display text-5xl font-medium leading-none md:text-7xl"
            />
          </div>
          <FadeIn>
            <p className="pb-2 text-xs uppercase tracking-[0.3em] text-muted">
              {String(projects.length).padStart(2, "0")} Projects
            </p>
          </FadeIn>
        </div>

        {/* Staggered editorial grid — right column offset for rhythm */}
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {projects.map((project, i) => {
            const right = i % 2 === 1;
            const tall = i % 4 === 0 || i % 4 === 3;
            return (
              <FadeIn
                key={project.id}
                delay={right ? 0.12 : 0}
                className={cn(right && "md:mt-28")}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  data-cursor="View"
                  className="group block"
                >
                  <Parallax offset={30}>
                    <ImageReveal>
                      <div
                        className={cn(
                          "relative overflow-hidden rounded-sm bg-muted-bg",
                          tall ? "aspect-[3/4]" : "aspect-[4/3]"
                        )}
                      >
                        <Image
                          src={project.coverUrl}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                      </div>
                    </ImageReveal>
                  </Parallax>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="mb-1.5 text-[10px] uppercase tracking-[0.35em] text-gold">
                        {project.category.name}
                      </p>
                      <h3 className="font-display text-2xl font-medium transition-colors duration-500 group-hover:text-gold md:text-3xl">
                        {project.title}
                      </h3>
                    </div>
                    <span className="font-display text-4xl text-muted/40 transition-colors duration-500 group-hover:text-gold/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn className="mt-24 text-center">
          <MagneticButton>
            <Button asChild variant="outline" size="lg">
              <Link href="/portfolio" data-cursor="All Work">
                View All Work &rarr;
              </Link>
            </Button>
          </MagneticButton>
        </FadeIn>
      </div>
    </section>
  );
}
