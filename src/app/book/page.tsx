import type { Metadata } from "next";
import { CalendarCheck, Camera, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion/reveal";
import { SplitTextReveal } from "@/components/motion/split-text";
import { BookingForm } from "@/components/booking/booking-form";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Book a Session",
    description:
      "Reserve your date — weddings, fashion, commercial, and destination sessions. Limited commissions accepted each season.",
    openGraph: {
      title: "Book a Session · Muhammad Haider",
      description: "Reserve your date for a cinematic photography session.",
    },
  };
}

const STEPS = [
  {
    Icon: CalendarCheck,
    title: "Reserve",
    text: "Share your date, location, and vision below. I confirm availability within 48 hours.",
  },
  {
    Icon: Sparkles,
    title: "Plan",
    text: "We refine the creative direction together — moodboards, timeline, and light planning.",
  },
  {
    Icon: Camera,
    title: "Create",
    text: "Shoot day. Calm direction, cinematic light, and a gallery delivered within three weeks.",
  },
];

export default function BookPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-36 pb-28 sm:px-6 md:pt-44">
      {/* Header */}
      <div className="text-center">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Booking</p>
        </FadeIn>
        <SplitTextReveal
          text="Reserve Your Date"
          as="h1"
          className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1] tracking-tight md:text-7xl"
        />
        <FadeIn delay={0.3}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
            A limited number of commissions are accepted each season to keep every project
            personal. Tell me about yours.
          </p>
        </FadeIn>
      </div>

      {/* Steps */}
      <div className="mx-auto mt-20 grid max-w-4xl gap-6 sm:grid-cols-3">
        {STEPS.map((s, i) => (
          <FadeIn key={s.title} delay={0.1 * i}>
            <div className="h-full rounded-2xl border border-border bg-card p-7 text-center">
              <s.Icon className="mx-auto h-6 w-6 text-gold" />
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Form */}
      <FadeIn delay={0.2} className="mx-auto mt-20 max-w-3xl">
        <div className="rounded-3xl border border-border bg-card p-8 sm:p-12">
          <BookingForm />
        </div>
      </FadeIn>
    </div>
  );
}
