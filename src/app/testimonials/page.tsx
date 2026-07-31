import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { TestimonialsContent } from "@/components/testimonials/testimonials-content";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Testimonials",
    description:
      "Words from brides, grooms, creative directors, and brand founders on working with Muhammad Haider.",
    openGraph: {
      title: "Testimonials · Muhammad Haider",
      description: "Kind words from clients around the world.",
    },
  };
}

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    where: { visible: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <TestimonialsContent
      testimonials={testimonials.map((t) => ({
        id: t.id,
        name: t.name,
        role: t.role,
        avatarUrl: t.avatarUrl,
        rating: t.rating,
        quote: t.quote,
      }))}
    />
  );
}
