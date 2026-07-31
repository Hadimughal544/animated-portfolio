"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { format } from "date-fns";
import { bookingSchema, type BookingInput } from "@/lib/validations";
import { SERVICES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";

const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
];

const selectClass =
  "flex h-11 w-full appearance-none rounded-xl border border-border bg-card px-4 text-sm outline-none transition focus:border-gold focus:ring-1 focus:ring-gold";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      eventType: "",
      date: "",
      time: "",
      location: "",
      budget: "",
      message: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      toast.error("Booking request failed. Please try again.");
      return;
    }
    setSubmitted(true);
  });

  const { errors, isSubmitting } = form.formState;
  const minDate = format(new Date(), "yyyy-MM-dd");

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="py-10 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 14 }}
          >
            <CheckCircle2 className="mx-auto h-16 w-16 text-gold" />
          </motion.div>
          <h2 className="mt-6 font-display text-4xl">Request Received</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            Thank you — your booking request is in. A confirmation email is on its way, and
            I&apos;ll personally reply within 48 hours to confirm availability and next steps.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild variant="gold">
              <Link href="/portfolio">Browse Portfolio</Link>
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                form.reset();
                setSubmitted(false);
              }}
            >
              New Request
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-6"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="booking-name">Full Name *</Label>
              <Input id="booking-name" placeholder="Your name" {...form.register("name")} />
              {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name.message}</p>}
            </div>
            <div>
              <Label htmlFor="booking-email">Email *</Label>
              <Input
                id="booking-email"
                type="email"
                placeholder="you@example.com"
                {...form.register("email")}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="booking-phone">Phone (optional)</Label>
              <Input id="booking-phone" type="tel" placeholder="+971 …" {...form.register("phone")} />
            </div>
            <div>
              <Label htmlFor="booking-event-type">Session Type *</Label>
              <select id="booking-event-type" className={selectClass} {...form.register("eventType")}>
                <option value="">Select a session type…</option>
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Other">Other</option>
              </select>
              {errors.eventType && (
                <p className="mt-1.5 text-xs text-red-500">{errors.eventType.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="booking-date">Preferred Date *</Label>
              <Input id="booking-date" type="date" min={minDate} {...form.register("date")} />
              {errors.date && <p className="mt-1.5 text-xs text-red-500">{errors.date.message}</p>}
            </div>
            <div>
              <Label htmlFor="booking-time">Preferred Time (optional)</Label>
              <Input id="booking-time" type="time" {...form.register("time")} />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="booking-location">Location (optional)</Label>
              <Input
                id="booking-location"
                placeholder="City, venue, or destination"
                {...form.register("location")}
              />
            </div>
            <div>
              <Label htmlFor="booking-budget">Budget (optional)</Label>
              <select id="booking-budget" className={selectClass} {...form.register("budget")}>
                <option value="">Select a range…</option>
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="booking-message">Your Vision (optional)</Label>
            <Textarea
              id="booking-message"
              rows={5}
              placeholder="Tell me about the day, the mood you're after, references you love…"
              {...form.register("message")}
            />
          </div>

          <Button type="submit" variant="gold" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Sending Request…" : "Request This Date"}
          </Button>
          <p className="text-center text-xs text-muted">
            No payment is taken now — this is an availability request only.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
