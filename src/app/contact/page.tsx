import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { prisma } from "@/lib/db";
import { FadeIn } from "@/components/motion/reveal";
import { SplitTextReveal } from "@/components/motion/split-text";
import { ContactForm } from "@/components/contact/contact-form";
import { AvailabilityCalendar } from "@/components/contact/availability-calendar";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Contact",
    description:
      "Get in touch about weddings, editorials, campaigns, and print inquiries. Based in Dubai & Lahore, available worldwide.",
    openGraph: {
      title: "Contact · Muhammad Haider",
      description: "Get in touch about weddings, editorials, campaigns, and print inquiries.",
    },
  };
}

export default async function ContactPage() {
  const [settingRows, confirmedBookings] = await Promise.all([
    prisma.siteSetting.findMany(),
    prisma.booking.findMany({
      where: { status: "CONFIRMED", date: { gte: new Date() } },
      select: { date: true },
    }),
  ]);

  const settings = Object.fromEntries(settingRows.map((r) => [r.key, r.value])) as Record<
    string,
    string
  >;
  const bookedDates = confirmedBookings.map((b) => b.date.toISOString());

  const socials = [
    { label: "Instagram", href: settings.instagram },
    { label: "Facebook", href: settings.facebook },
    { label: "Twitter", href: settings.twitter },
    { label: "YouTube", href: settings.youtube },
    { label: "Vimeo", href: settings.vimeo },
  ].filter((s) => Boolean(s.href));

  return (
    <div className="mx-auto max-w-7xl px-4 pt-36 pb-28 sm:px-6 md:pt-44">
      {/* Header */}
      <div className="text-center">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Contact</p>
        </FadeIn>
        <SplitTextReveal
          text="Let's Talk Light"
          as="h1"
          className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1] tracking-tight md:text-7xl"
        />
        <FadeIn delay={0.3}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
            Weddings, editorials, campaigns, or prints — tell me about your project and I&apos;ll
            reply within two business days.
          </p>
        </FadeIn>
      </div>

      <div className="mt-20 grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        {/* Form */}
        <div>
          <FadeIn>
            <h2 className="font-display text-3xl">Send a Message</h2>
          </FadeIn>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-10">
          <FadeIn delay={0.1}>
            <h2 className="font-display text-3xl">Details</h2>
            <div className="mt-6 space-y-4 text-sm">
              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-4 text-muted transition hover:text-gold"
                >
                  <Mail className="h-4 w-4 text-gold" /> {settings.email}
                </a>
              )}
              {settings.phone && (
                <a
                  href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-4 text-muted transition hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold" /> {settings.phone}
                </a>
              )}
              {settings.address && (
                <p className="flex items-center gap-4 text-muted">
                  <MapPin className="h-4 w-4 shrink-0 text-gold" /> {settings.address}
                </p>
              )}
            </div>
          </FadeIn>

          {socials.length > 0 && (
            <FadeIn delay={0.2}>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Follow</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {socials.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition hover:border-gold hover:text-gold"
                  >
                    {label} <ArrowUpRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </FadeIn>
          )}

          <FadeIn delay={0.3}>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Studio · Dubai</p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Studio location — Dubai"
                src="https://www.openstreetmap.org/export/embed.html?bbox=55.1400%2C25.1300%2C55.3800%2C25.2800&layer=mapnik&marker=25.2048%2C55.2708"
                className="h-64 w-full border-0 grayscale transition duration-700 hover:grayscale-0"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Availability */}
      <section className="mt-28 border-t border-border pt-20">
        <FadeIn className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Availability</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Check My Calendar</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            Dates marked in gold are already reserved. Everything else is open for enquiry.
          </p>
        </FadeIn>
        <FadeIn delay={0.15} className="mx-auto mt-12 max-w-xl">
          <AvailabilityCalendar bookedDates={bookedDates} />
        </FadeIn>
      </section>
    </div>
  );
}
