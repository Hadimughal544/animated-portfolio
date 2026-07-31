import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Clock, MessageCircle } from "lucide-react";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { FadeIn, ImageReveal } from "@/components/motion/reveal";
import { CommentForm } from "@/components/blog/comment-form";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });
  if (!post || post.status !== "PUBLISHED") return { title: "Story not found" };
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt ?? undefined,
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt ?? undefined,
      type: "article",
      images: post.coverUrl ? [{ url: post.coverUrl }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;

  const post = await prisma.post.findUnique({
    where: { slug },
    include: {
      category: true,
      comments: {
        where: { approved: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!post || post.status !== "PUBLISHED") notFound();

  const related = await prisma.post.findMany({
    where: {
      status: "PUBLISHED",
      id: { not: post.id },
      ...(post.categoryId ? { categoryId: post.categoryId } : {}),
    },
    include: { category: true },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  return (
    <article className="pt-36 pb-28 md:pt-44">
      {/* Header */}
      <header className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <FadeIn>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted transition hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
          </Link>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="mt-8 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.25em] text-muted">
            {post.category && <span className="text-gold">{post.category.name}</span>}
            <span>{post.publishedAt ? formatDate(post.publishedAt) : formatDate(post.createdAt)}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {post.readingTime} min read
            </span>
          </div>
          <h1 className="mt-6 font-display text-4xl leading-tight tracking-tight md:text-6xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">{post.excerpt}</p>
          )}
        </FadeIn>
      </header>

      {/* Cover */}
      {post.coverUrl && (
        <div className="mx-auto mt-14 max-w-5xl px-4 sm:px-6">
          <ImageReveal className="rounded-3xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
              <Image
                src={post.coverUrl}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </ImageReveal>
        </div>
      )}

      {/* Content */}
      <div className="mx-auto mt-16 max-w-3xl px-4 sm:px-6">
        <FadeIn>
          <div className="prose-blog">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </FadeIn>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto mt-28 max-w-7xl border-t border-border px-4 pt-20 sm:px-6">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Keep Reading</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">Related Stories</h2>
          </FadeIn>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <FadeIn key={r.id} delay={0.08 * i}>
                <Link href={`/blog/${r.slug}`} className="group block h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-500 hover:border-gold/50">
                    {r.coverUrl && (
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={r.coverUrl}
                          alt={r.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-muted">
                        {r.category && <span className="text-gold">{r.category.name}</span>}
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {r.readingTime} min
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl leading-snug transition group-hover:text-gold">
                        {r.title}
                      </h3>
                    </div>
                  </article>
                </Link>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* Comments */}
      <section className="mx-auto mt-28 max-w-3xl border-t border-border px-4 pt-20 sm:px-6">
        <FadeIn>
          <div className="flex items-center gap-3">
            <MessageCircle className="h-5 w-5 text-gold" />
            <h2 className="font-display text-3xl">
              Comments{" "}
              <span className="text-xl text-muted">({post.comments.length})</span>
            </h2>
          </div>
        </FadeIn>

        <div className="mt-10 space-y-8">
          {post.comments.length === 0 ? (
            <FadeIn>
              <p className="text-sm text-muted">Be the first to share your thoughts.</p>
            </FadeIn>
          ) : (
            post.comments.map((c, i) => (
              <FadeIn key={c.id} delay={0.05 * i}>
                <div className="rounded-2xl border border-border bg-card p-6">
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted-bg font-display text-lg text-gold">
                      {c.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{c.name}</p>
                      <p className="text-xs text-muted">{formatDate(c.createdAt)}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{c.body}</p>
                </div>
              </FadeIn>
            ))
          )}
        </div>

        <FadeIn delay={0.1} className="mt-14">
          <h3 className="font-display text-2xl">Leave a Comment</h3>
          <p className="mt-2 text-xs text-muted">
            Your comment will appear after moderation. Your email stays private.
          </p>
          <div className="mt-6">
            <CommentForm postId={post.id} />
          </div>
        </FadeIn>
      </section>
    </article>
  );
}
