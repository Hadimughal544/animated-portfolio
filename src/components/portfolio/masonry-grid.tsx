"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Lightbox, type LightboxItem } from "@/components/portfolio/lightbox";

export type PortfolioProject = {
  id: string;
  title: string;
  slug: string;
  coverUrl: string;
  camera: string | null;
  lens: string | null;
  location: string | null;
  year: number | null;
  category: { id: string; name: string; slug: string };
  images: { id: string; url: string; alt: string | null; likes: number }[];
};

export type PortfolioCategory = {
  id: string;
  name: string;
  slug: string;
};

const ASPECTS = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[4/5]"];

export function MasonryGrid({
  projects,
  categories,
}: {
  projects: PortfolioProject[];
  categories: PortfolioCategory[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category.slug === activeCategory),
    [projects, activeCategory]
  );

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filtered.map((p) => {
        const firstImage = p.images[0];
        return {
          imageId: firstImage?.id,
          url: p.coverUrl,
          title: p.title,
          category: p.category.name,
          camera: p.camera,
          lens: p.lens,
          location: p.location,
          year: p.year,
          likes: firstImage?.likes ?? 0,
          href: `/portfolio/${p.slug}`,
        };
      }),
    [filtered]
  );

  const pills = [{ id: "all", name: "All", slug: "all" }, ...categories];

  return (
    <div>
      {/* Filter pills */}
      <div className="mb-14 flex flex-wrap items-center gap-2">
        {pills.map((cat) => {
          const active = activeCategory === cat.slug;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.slug);
                setLightboxIndex(null);
              }}
              className={`relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                active ? "text-ink" : "text-muted hover:text-foreground"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: "spring", stiffness: 350, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Masonry columns */}
      <motion.div layout className="masonry">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="masonry-item"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setLightboxIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(i);
                  }
                }}
                data-cursor="Open"
                aria-label={`Open ${project.title} in lightbox`}
                className="group relative block w-full cursor-pointer overflow-hidden rounded-sm text-left"
              >
                <div className={`relative w-full ${ASPECTS[i % ASPECTS.length]} bg-muted-bg`}>
                  <Image
                    src={project.coverUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="mb-1.5 text-[10px] uppercase tracking-[0.35em] text-gold">
                      {project.category.name}
                    </p>
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="font-display text-2xl font-medium text-white">
                        {project.title}
                      </h3>
                      <Link
                        href={`/portfolio/${project.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} project page`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-gold hover:text-gold"
                      >
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-24 text-center text-muted">
          No projects in this category yet.
        </p>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && lightboxItems[lightboxIndex] && (
          <Lightbox
            items={lightboxItems}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
