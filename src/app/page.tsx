import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { Hero3D } from "@/components/home/hero-3d";
import { FeaturedWork } from "@/components/home/featured-work";
import { HomeSections } from "@/components/home/home-sections";
import { JsonLd, personJsonLd } from "@/components/seo/json-ld";

export const revalidate = 300;

const DEFAULT_BIO =
  "I am Muhammad Haider — a photographer and visual storyteller devoted to the poetry of light. For over a decade I have chased fleeting moments across weddings, editorials, and far-flung landscapes, turning them into images that feel like memory itself: cinematic, intimate, and unrepeatable.";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Muhammad Haider — Photographer & Visual Storyteller",
    description:
      "Cinematic wedding, fashion, and commercial photography by Muhammad Haider. Explore a portfolio of award-inspired visual storytelling.",
    openGraph: {
      title: "Muhammad Haider — Photographer & Visual Storyteller",
      description:
        "Cinematic wedding, fashion, and commercial photography. Explore the portfolio and book a session.",
    },
  };
}

export default async function HomePage() {
  const [projects, testimonials, posts, settings] = await Promise.all([
    prisma.project.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 8,
      select: {
        id: true,
        title: true,
        slug: true,
        coverUrl: true,
        category: { select: { name: true } },
      },
    }),
    prisma.testimonial.findMany({
      where: { visible: true },
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        name: true,
        role: true,
        avatarUrl: true,
        rating: true,
        quote: true,
      },
    }),
    prisma.post.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      take: 3,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        coverUrl: true,
        publishedAt: true,
        readingTime: true,
      },
    }),
    prisma.siteSetting.findMany(),
  ]);

  const settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));
  const bio = settingsMap.aboutBio ?? settingsMap.bio ?? settingsMap.about ?? DEFAULT_BIO;

  return (
    <>
      <JsonLd data={personJsonLd} />
      <Hero3D />
      <FeaturedWork projects={projects} />
      <HomeSections bio={bio} testimonials={testimonials} posts={posts} />
    </>
  );
}
