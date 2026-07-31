"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MagneticButton } from "@/components/motion/interactive";
import { Button } from "@/components/ui/button";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

export function Hero3D() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Hero text drifts up and fades as the object takes over on scroll.
  const textY = useTransform(scrollYProgress, [0, 0.12], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <>
      {/* Fixed 3D object behind the entire page; animates with scroll.
          Rendered via portal to <body> so the page-transition wrapper's
          transform/filter styles can't break position: fixed. */}
      {mounted &&
        !reduceMotion &&
        createPortal(
          <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
            <HeroScene scroll={scrollYProgress} />
          </div>,
          document.body
        )}

      <section className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
        {/* Soft vignette so text stays readable over the object */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,color-mix(in_oklab,var(--background)_65%,transparent)_100%)]" />
        <div className="grain" />

        <motion.div
          className="relative z-10 flex flex-col items-center"
          style={reduceMotion ? undefined : { y: textY, opacity: textOpacity }}
        >
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 text-[11px] uppercase tracking-[0.5em] text-gold"
          >
            Est. 2014 · Fine Art Photography
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[15vw] font-medium leading-[0.95] tracking-tight sm:text-[11vw] lg:text-[8.5vw]"
          >
            Muhammad Haider
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-sm uppercase tracking-[0.35em] text-muted sm:text-base"
          >
            Photographer · Visual Storyteller
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
          >
            <MagneticButton>
              <Button asChild variant="gold" size="lg">
                <Link href="/portfolio" data-cursor="Explore">
                  View Portfolio
                </Link>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="hover:border-gold hover:text-gold"
              >
                <Link href="/book" data-cursor="Book">
                  Book a Session
                </Link>
              </Button>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3"
        >
          <span className="text-[10px] uppercase tracking-[0.35em] text-muted">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block h-8 w-px bg-gradient-to-b from-gold to-transparent"
          />
        </motion.div>
      </section>
    </>
  );
}
