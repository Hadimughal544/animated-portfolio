export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Haider",
  jobTitle: "Photographer",
  description: "Photographer and visual storyteller specializing in cinematic weddings, fashion, and commercial work.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  sameAs: [
    "https://instagram.com/",
    "https://facebook.com/",
    "https://x.com/",
  ],
};
