"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useUIStore } from "@/lib/store";

export function CustomCursor() {
  const label = useUIStore((s) => s.cursorLabel);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 35 });
  const sy = useSpring(y, { stiffness: 400, damping: 35 });
  const ringX = useSpring(x, { stiffness: 180, damping: 28 });
  const ringY = useSpring(y, { stiffness: 180, damping: 28 });
  const mounted = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    mounted.current = true;
    document.documentElement.classList.add("cursor-none-site");
    setVisible(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("[data-cursor]") as HTMLElement | null;
      if (target) {
        setHovering(true);
        useUIStore.getState().setCursorLabel(target.dataset.cursor || "View");
      } else {
        const interactive = (e.target as HTMLElement)?.closest("a,button,input,textarea,[role='button']");
        setHovering(!!interactive);
        if (!interactive) useUIStore.getState().setCursorLabel(null);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      document.documentElement.classList.remove("cursor-none-site");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden mix-blend-difference md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className={`rounded-full bg-white transition-all duration-300 ${
            hovering || label ? "h-3 w-3 opacity-0" : "h-2 w-2 opacity-100"
          }`}
        />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden md:block"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-300 ${
            hovering || label
              ? "h-20 w-20 border-gold bg-gold/20 text-[10px] uppercase tracking-[0.25em] text-gold"
              : "h-8 w-8 border-white/40"
          }`}
        >
          {label}
        </div>
      </motion.div>
    </>
  );
}
