"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Music2, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useUIStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const musicEnabled = useUIStore((s) => s.musicEnabled);
  const toggleMusic = useUIStore((s) => s.toggleMusic);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          hidden ? "-translate-y-full" : "translate-y-0",
          scrolled ? "glass py-3" : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="group focus-ring" data-cursor="Home">
            <span className="font-display text-2xl tracking-tight">MH</span>
            <span className="ml-2 hidden text-[10px] uppercase tracking-[0.3em] text-muted sm:inline">
              Muhammad Haider
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-xs uppercase tracking-[0.22em] transition hover:text-gold",
                  pathname === l.href ? "text-gold" : "text-foreground/80"
                )}
                data-cursor="Open"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/admin/login"
              className="text-xs uppercase tracking-[0.22em] text-muted transition hover:text-gold"
            >
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Toggle music"
              onClick={toggleMusic}
              className={cn(
                "rounded-full p-2 transition hover:bg-muted-bg",
                musicEnabled && "text-gold"
              )}
            >
              <Music2 className="h-4 w-4" />
            </button>
            {mounted && (
              <button
                type="button"
                aria-label="Toggle theme"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full p-2 transition hover:bg-muted-bg"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            )}
            <button
              type="button"
              aria-label="Open menu"
              className="rounded-full p-2 lg:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] bg-black text-white lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between px-4 py-5">
              <span className="font-display text-2xl">MH</span>
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 px-8 pt-16">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link href={l.href} className="font-display text-4xl" onClick={() => setOpen(false)}>
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <Link href="/book" className="mt-6 text-gold" onClick={() => setOpen(false)}>
                Book a Session
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
