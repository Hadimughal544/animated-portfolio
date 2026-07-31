import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { FadeIn } from "@/components/motion/reveal";
import { SplitTextReveal } from "@/components/motion/split-text";
import { MasonryGrid } from "@/components/portfolio/masonry-grid";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "A curated collection of cinematic photography by Muhammad Haider — weddings, fashion editorials, commercial campaigns, and landscapes.",
  openGraph: {
    title: "Portfolio · Muhammad Haider",
    description:
      "A curated collection of cinematic photography — weddings, fashion, commercial, and landscapes.",
  },
};

export default async function PortfolioPage() {
  const [projects, categories] = await Promise.all([
    prisma.project.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      select: {
        id: true,
        title: true,
        slug: true,
        coverUrl: true,
        camera: true,
        lens: true,
        location: true,
        year: true,
        category: { select: { id: true, name: true, slug: true } },
        images: {
          orderBy: { sortOrder: "asc" },
          select: { id: true, url: true, alt: true, likes: true },
        },
      },
    }),
    prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, slug: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-16 md:pb-40 md:pt-44">
      <header className="mb-16 md:mb-20">
        <FadeIn>
          <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">
            The Collection
          </p>
        </FadeIn>
        <SplitTextReveal
          as="h1"
          text="Portfolio"
          className="font-display text-6xl font-medium leading-none md:text-8xl"
        />
        <FadeIn delay={0.2}>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">
            {projects.length} stories captured in light — from intimate wedding
            moments to editorial campaigns and untamed landscapes.
          </p>
        </FadeIn>
      </header>

      <FadeIn delay={0.1}>
        <MasonryGrid projects={projects} categories={categories} />
      </FadeIn>
    </div>
  );
}
