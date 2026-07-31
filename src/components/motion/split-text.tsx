"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function SplitTextReveal({
  text,
  as: Tag = "h1",
  className,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = text.split(" ");
    el.innerHTML = words
      .map(
        (w) =>
          `<span class="inline-block overflow-hidden pb-1 mr-[0.25em]"><span class="inline-block translate-y-full opacity-0 word">${w}</span></span>`
      )
      .join("");

    const targets = el.querySelectorAll(".word");
    gsap.to(targets, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.06,
      delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
      },
    });
  }, [text, delay]);

  return <Tag ref={ref as never} className={cn(className)} />;
}
