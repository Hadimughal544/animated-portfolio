"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/lib/store";

export function Preloader() {
  const done = useUIStore((s) => s.preloaderDone);
  const setDone = useUIStore((s) => s.setPreloaderDone);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (done) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDone(true);
      return;
    }

    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 12 + 4;
      if (p >= 100) {
        p = 100;
        setProgress(100);
        clearInterval(id);
        setTimeout(() => setDone(true), 500);
      } else {
        setProgress(Math.floor(p));
      }
    }, 80);

    return () => clearInterval(id);
  }, [done, setDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black text-white"
          exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <p className="font-display text-5xl tracking-tight md:text-7xl">MH</p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-gold">Muhammad Haider</p>
          </motion.div>
          <div className="h-[1px] w-48 overflow-hidden bg-white/10">
            <motion.div className="h-full bg-gold" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-4 font-display text-2xl tabular-nums text-white/60">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
