import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { AboutContent } from "@/components/about/about-content";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "About",
    description:
      "Meet Muhammad Haider — destination photographer crafting cinematic weddings, fashion editorials, and brand stories across the globe.",
    openGraph: {
      title: "About · Muhammad Haider",
      description:
        "Destination photographer crafting cinematic weddings, fashion editorials, and brand stories.",
    },
  };
}

async function getSettings() {
  const rows = await prisma.siteSetting.findMany();
  return Object.fromEntries(rows.map((r) => [r.key, r.value])) as Record<string, string>;
}

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <AboutContent
      bio={
        settings.aboutBio ??
        "Muhammad Haider is a destination photographer specializing in cinematic weddings, fashion editorials, and brand storytelling."
      }
      stats={{
        years: Number(settings.yearsExperience ?? 12),
        shoots: Number(settings.totalShoots ?? 480),
        awards: Number(settings.awardsCount ?? 24),
        clients: Number(settings.clientsCount ?? 350),
      }}
    />
  );
}
