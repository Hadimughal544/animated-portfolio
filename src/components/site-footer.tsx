"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { newsletterSchema } from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/reveal";
import type { z } from "zod";

export function SiteFooter() {
  const pathname = usePathname();
  const form = useForm<z.infer<typeof newsletterSchema>>({
    resolver: zodResolver(newsletterSchema),
  });

  if (pathname?.startsWith("/admin")) return null;

  const onSubmit = form.handleSubmit(async (values) => {
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      toast.error("Could not subscribe");
      return;
    }
    toast.success("Welcome to the list");
    form.reset();
  });

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-3">
        <FadeIn>
          <p className="font-display text-4xl">Muhammad Haider</p>
          <p className="mt-3 max-w-sm text-sm text-muted">
            Photographer & visual storyteller crafting cinematic imagery for weddings, fashion, and brands worldwide.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-xs uppercase tracking-[0.25em] text-muted">Explore</p>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            {[
              ["/portfolio", "Portfolio"],
              ["/services", "Services"],
              ["/about", "About"],
              ["/blog", "Journal"],
              ["/book", "Book a Session"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="transition hover:text-gold">
                {label}
              </Link>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-xs uppercase tracking-[0.25em] text-muted">Newsletter</p>
          <p className="mt-3 text-sm text-muted">New work, travel notes, and behind-the-scenes.</p>
          <form onSubmit={onSubmit} className="mt-4 flex gap-2">
            <Input placeholder="Email address" {...form.register("email")} />
            <Button type="submit" variant="gold">
              Join
            </Button>
          </form>
        </FadeIn>
      </div>
      <div className="border-t border-border px-4 py-6 text-center text-xs text-muted sm:px-6">
        © {new Date().getFullYear()} Muhammad Haider. All rights reserved.
      </div>
    </footer>
  );
}
