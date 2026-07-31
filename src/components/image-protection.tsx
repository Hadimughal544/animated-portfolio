"use client";

import { useEffect } from "react";
import { useUIStore } from "@/lib/store";

export function ImageProtection() {
  const protect = useUIStore((s) => s.protectImages);

  useEffect(() => {
    if (!protect) return;
    const prevent = (e: Event) => e.preventDefault();
    document.addEventListener("contextmenu", prevent);
    document.addEventListener("dragstart", prevent);
    return () => {
      document.removeEventListener("contextmenu", prevent);
      document.removeEventListener("dragstart", prevent);
    };
  }, [protect]);

  return null;
}
