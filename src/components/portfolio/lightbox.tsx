"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Info,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export type LightboxItem = {
  /** ProjectImage id — enables the like button when present */
  imageId?: string;
  url: string;
  title: string;
  alt?: string | null;
  category?: string | null;
  camera?: string | null;
  lens?: string | null;
  location?: string | null;
  year?: number | null;
  aperture?: string | null;
  shutterSpeed?: string | null;
  iso?: string | null;
  focalLength?: string | null;
  likes?: number;
  /** Optional link to the full project page */
  href?: string;
};

export function Lightbox({
  items,
  initialIndex,
  onClose,
}: {
  items: LightboxItem[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [shared, setShared] = useState(false);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const item = items[index];

  const goPrev = useCallback(() => {
    setZoomed(false);
    setIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  const goNext = useCallback(() => {
    setZoomed(false);
    setIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, goPrev, goNext]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const likeCount = item.imageId
    ? likes[item.imageId] ?? item.likes ?? 0
    : item.likes ?? 0;
  const isLiked = item.imageId ? likedIds.has(item.imageId) : false;

  async function handleLike() {
    const imageId = item.imageId;
    if (!imageId || likedIds.has(imageId)) return;
    setLikedIds((prev) => new Set(prev).add(imageId));
    setLikes((prev) => ({ ...prev, [imageId]: likeCount + 1 }));
    try {
      const res = await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageId }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.likes === "number") {
          setLikes((prev) => ({ ...prev, [imageId]: data.likes }));
        }
      }
    } catch {
      // keep the optimistic count
    }
  }

  async function handleShare() {
    const url = item.href
      ? `${window.location.origin}${item.href}`
      : window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: item.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch {
      // user dismissed the share sheet
    }
  }

  const metadata: { label: string; value: string }[] = [
    item.category && { label: "Category", value: item.category },
    item.camera && { label: "Camera", value: item.camera },
    item.lens && { label: "Lens", value: item.lens },
    item.focalLength && { label: "Focal Length", value: item.focalLength },
    item.aperture && { label: "Aperture", value: item.aperture },
    item.shutterSpeed && { label: "Shutter", value: item.shutterSpeed },
    item.iso && { label: "ISO", value: item.iso },
    item.location && { label: "Location", value: item.location },
    item.year && { label: "Year", value: String(item.year) },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-4 py-4 md:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-1 md:gap-2">
          <button
            onClick={handleLike}
            disabled={!item.imageId}
            aria-label="Like this image"
            className="flex h-10 items-center gap-2 rounded-full px-3 transition-colors hover:bg-white/10 disabled:opacity-40"
          >
            <Heart
              size={18}
              className={isLiked ? "fill-gold text-gold" : "text-white"}
            />
            <span className="text-xs tabular-nums">{likeCount}</span>
          </button>
          <button
            onClick={handleShare}
            aria-label="Share"
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10"
          >
            {shared ? <Check size={18} className="text-gold" /> : <Share2 size={18} />}
          </button>
          <button
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10"
          >
            {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          </button>
          <button
            onClick={() => setShowInfo((s) => !s)}
            aria-label="Toggle info panel"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10 ${
              showInfo ? "text-gold" : ""
            }`}
          >
            <Info size={18} />
          </button>
          <button
            onClick={onClose}
            aria-label="Close lightbox"
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="relative flex min-h-0 flex-1">
        <div
          className={`relative flex-1 ${zoomed ? "overflow-auto" : "overflow-hidden"}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: zoomed ? 1.6 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={`relative h-full w-full ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
              onClick={() => setZoomed((z) => !z)}
            >
              <Image
                src={item.url}
                alt={item.alt ?? item.title}
                fill
                sizes="100vw"
                className="object-contain px-2 pb-2 md:px-14"
                priority
              />
            </motion.div>
          </AnimatePresence>

          {/* Prev / Next */}
          {items.length > 1 && (
            <>
              <button
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 transition-colors hover:border-gold hover:text-gold md:left-6"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 transition-colors hover:border-gold hover:text-gold md:right-6"
              >
                <ArrowRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Metadata panel */}
        <AnimatePresence>
          {showInfo && (
            <motion.aside
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 max-h-[45%] overflow-y-auto border-t border-white/10 bg-black/85 p-6 md:static md:inset-auto md:max-h-none md:w-[320px] md:shrink-0 md:border-l md:border-t-0 md:p-8"
            >
              {item.category && (
                <p className="mb-2 text-[10px] uppercase tracking-[0.35em] text-gold">
                  {item.category}
                </p>
              )}
              <h2 className="font-display text-2xl font-medium md:text-3xl">
                {item.title}
              </h2>

              {metadata.length > 0 && (
                <dl className="mt-8 space-y-4">
                  {metadata.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3"
                    >
                      <dt className="text-[10px] uppercase tracking-[0.25em] text-white/50">
                        {m.label}
                      </dt>
                      <dd className="text-right text-sm">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {item.href && (
                <Link
                  href={item.href}
                  className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:text-gold-soft"
                >
                  View Full Project <ArrowRight size={14} />
                </Link>
              )}
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
