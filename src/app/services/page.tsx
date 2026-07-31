import type { Metadata } from "next";
import { ServicesContent } from "@/components/services/services-content";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Services & Pricing",
    description:
      "Wedding, fashion, commercial, product, event, drone, and film services — cinematic photography packages crafted for every story.",
    openGraph: {
      title: "Services & Pricing · Muhammad Haider",
      description:
        "Cinematic photography packages for weddings, fashion, brands, and events worldwide.",
    },
  };
}

export default function ServicesPage() {
  return <ServicesContent />;
}
