import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { prisma } from "@/lib/db";
import { formatDate, cn } from "@/lib/utils";
import { FadeIn, ImageReveal } from "@/components/motion/reveal";
import { SplitTextReveal } from "@/components/motion/split-text";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string; category?: string }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: q ? `Search: ${q} — Journal` : "Journal",
    description:
      "Field notes on light, travel, gear, and the craft of cinematic photography — from destination weddings to studio editorials.",
    openGraph: {
      title: "Journal · Muhammad Haider",
      description: "Field notes on light, travel, gear, and the craft of cinematic photography.",
    },
  };
}

export default async function BlogPage({ searchParams }: { searchParams: SearchParams }) {
  const { q, category } = await searchParams;
  const query = q?.trim() || undefined;
  const categorySlug = category?.trim() || undefined;

  const [posts, categories] = await Promise.all([
    prisma.post.findMany({
      where: {
        status: "PUBLISHED",
        ...(categorySlug ? { category: { slug: categorySlug } } : {}),
        ...(query
          ? {
              OR: [
                { title: { contains: query, mode: "insensitive" } },
                { excerpt: { contains: query, mode: "insensitive" } },
                { content: { contains: query, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      include: { category: true },
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    }),
    prisma.postCategory.findMany({
      include: { _count: { select: { posts: { where: { status: "PUBLISHED" } } } } },
      orderBy: { name: "asc" },
    }),
  ]);

  const isFiltered = Boolean(query || categorySlug);
  const featured = !isFiltered ? posts.find((p) => p.featured) ?? posts[0] : undefined;
  const gridPosts = featured ? posts.filter((p) => p.id !== featured.id) : posts;

  const categoryHref = (slug?: string) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (slug) params.set("category", slug);
    const s = params.toString();
    return s ? `/blog?${s}` : "/blog";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-36 pb-28 sm:px-6 md:pt-44">
      {/* Header */}
      <div className="text-center">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Journal</p>
        </FadeIn>
        <SplitTextReveal
          text="Notes on Light & Craft"
          as="h1"
          className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1] tracking-tight md:text-7xl"
        />
        <FadeIn delay={0.3}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
            Technique, travel stories, gear philosophy, and behind-the-scenes from shoots around the
            world.
          </p>
        </FadeIn>
      </div>

      {/* Search + categories */}
      <FadeIn delay={0.4} className="mt-14">
        <form action="/blog" method="GET" className="mx-auto flex max-w-md gap-2">
          {categorySlug && <input type="hidden" name="category" value={categorySlug} />}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search the journal…"
              className="h-11 w-full rounded-full border border-border bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted focus:border-gold focus:ring-1 focus:ring-gold"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-full bg-gold px-6 text-sm font-medium text-ink transition hover:bg-gold-soft"
          >
            Search
          </button>
        </form>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Link
            href={categoryHref(undefined)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] transition",
              !categorySlug
                ? "border-gold bg-gold text-ink"
                : "border-border text-muted hover:border-gold hover:text-gold"
            )}
          >
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={categoryHref(c.slug)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] transition",
                categorySlug === c.slug
                  ? "border-gold bg-gold text-ink"
                  : "border-border text-muted hover:border-gold hover:text-gold"
              )}
            >
              {c.name} <span className="opacity-60">({c._count.posts})</span>
            </Link>
          ))}
        </div>
      </FadeIn>

      {/* Featured hero */}
      {featured && (
        <FadeIn delay={0.2} className="mt-20">
          <Link href={`/blog/${featured.slug}`} className="group block">
            <div className="grid gap-8 overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2">
              {featured.coverUrl && (
                <ImageReveal className="h-full">
                  <div className="relative aspect-[16/10] h-full lg:aspect-auto lg:min-h-[420px]">
                    <Image
                      src={featured.coverUrl}
                      alt={featured.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                </ImageReveal>
              )}
              <div className="flex flex-col justify-center p-8 lg:p-14">
                <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.25em] text-muted">
                  <span className="text-gold">Featured</span>
                  {featured.category && <span>{featured.category.name}</span>}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {featured.readingTime} min read
                  </span>
                </div>
                <h2 className="mt-5 font-display text-4xl leading-tight transition group-hover:text-gold md:text-5xl">
                  {featured.title}
                </h2>
                {featured.excerpt && (
                  <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">
                    {featured.excerpt}
                  </p>
                )}
                <p className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                  Read the story <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </p>
              </div>
            </div>
          </Link>
        </FadeIn>
      )}

      {/* Grid */}
      {gridPosts.length === 0 && !featured ? (
        <FadeIn className="mt-24 text-center">
          <p className="font-display text-3xl">No stories found</p>
          <p className="mt-3 text-sm text-muted">
            Try a different search{categorySlug ? " or category" : ""}.
          </p>
          <Link href="/blog" className="mt-6 inline-block text-xs uppercase tracking-[0.25em] text-gold hover:underline">
            Clear filters
          </Link>
        </FadeIn>
      ) : (
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {gridPosts.map((post, i) => (
            <FadeIn key={post.id} delay={0.05 * (i % 3)}>
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-500 hover:border-gold/50">
                  {post.coverUrl && (
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={post.coverUrl}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-muted">
                      {post.category && <span className="text-gold">{post.category.name}</span>}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {post.readingTime} min
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl leading-snug transition group-hover:text-gold">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                    )}
                    <p className="mt-6 text-xs text-muted">
                      {post.publishedAt ? formatDate(post.publishedAt) : formatDate(post.createdAt)}
                    </p>
                  </div>
                </article>
              </Link>
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
}
