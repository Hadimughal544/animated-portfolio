import { cache } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { FadeIn, ImageReveal, ScaleIn } from "@/components/motion/reveal";
import { SplitTextReveal } from "@/components/motion/split-text";
import { MagneticButton } from "@/components/motion/interactive";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

const getProject = cache(async (slug: string) => {
  const project = await prisma.project.findUnique({
    where: { slug },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      tags: true,
    },
  });
  if (!project || !project.published) return null;
  return project;
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project Not Found" };

  const description =
    project.seoDescription ?? project.description.slice(0, 160);
  return {
    title: project.seoTitle ?? project.title,
    description,
    openGraph: {
      title: project.seoTitle ?? project.title,
      description,
      images: [{ url: project.coverUrl }],
    },
  };
}

const GALLERY_ASPECTS = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[4/3]"];

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const [related] = await Promise.all([
    prisma.project.findMany({
      where: {
        published: true,
        categoryId: project.categoryId,
        id: { not: project.id },
      },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        title: true,
        slug: true,
        coverUrl: true,
        category: { select: { name: true } },
      },
    }),
    prisma.project.update({
      where: { id: project.id },
      data: { viewCount: { increment: 1 } },
      select: { id: true },
    }),
  ]);

  const galleryImages = project.images.filter((img) => !img.isBts);
  const btsImages = project.images.filter((img) => img.isBts);

  const details: { label: string; value: string }[] = [
    { label: "Category", value: project.category.name },
    project.camera && { label: "Camera", value: project.camera },
    project.lens && { label: "Lens", value: project.lens },
    project.location && { label: "Location", value: project.location },
    project.client && { label: "Client", value: project.client },
    project.year && { label: "Year", value: String(project.year) },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <article className="pb-28 md:pb-40">
      {/* ——— Hero ——— */}
      <header className="relative h-[70vh] w-full overflow-hidden bg-black md:h-[85vh]">
        <ScaleIn className="absolute inset-0">
          <Image
            src={project.coverUrl}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </ScaleIn>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />
        <div className="grain" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-14 md:px-16 md:pb-20">
          <FadeIn>
            <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">
              {project.category.name}
              {project.year ? ` · ${project.year}` : ""}
            </p>
          </FadeIn>
          <SplitTextReveal
            as="h1"
            text={project.title}
            className="font-display text-5xl font-medium leading-[1.02] text-white md:text-8xl"
          />
        </div>
      </header>

      {/* ——— Details + description ——— */}
      <section className="mx-auto max-w-7xl px-6 pt-16 md:px-16 md:pt-24">
        <FadeIn>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted transition-colors hover:text-gold"
          >
            <ArrowLeft size={14} /> All Work
          </Link>
        </FadeIn>

        <div className="mt-12 grid gap-14 md:grid-cols-[1fr_380px] md:gap-20">
          <FadeIn delay={0.1}>
            <p className="font-display text-2xl font-normal leading-relaxed md:text-3xl">
              {project.description}
            </p>
            {project.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="rounded-full border border-border px-4 py-1.5 text-[11px] uppercase tracking-[0.15em] text-muted"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </FadeIn>

          <FadeIn delay={0.2}>
            <dl className="grid grid-cols-2 gap-x-8 md:grid-cols-1">
              {details.map((d) => (
                <div key={d.label} className="border-b border-border py-5">
                  <dt className="mb-1.5 text-[10px] uppercase tracking-[0.3em] text-gold">
                    {d.label}
                  </dt>
                  <dd className="text-sm">{d.value}</dd>
                </div>
              ))}
              <div className="border-b border-border py-5">
                <dt className="mb-1.5 text-[10px] uppercase tracking-[0.3em] text-gold">
                  Views
                </dt>
                <dd className="text-sm tabular-nums">
                  {(project.viewCount + 1).toLocaleString()}
                </dd>
              </div>
            </dl>
          </FadeIn>
        </div>
      </section>

      {/* ——— Gallery ——— */}
      {galleryImages.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pt-24 md:px-16 md:pt-32">
          <FadeIn>
            <h2 className="mb-12 font-display text-3xl font-medium md:text-5xl">
              The Gallery
            </h2>
          </FadeIn>
          <div className="masonry">
            {galleryImages.map((img, i) => (
              <div key={img.id} className="masonry-item">
                <ImageReveal className="rounded-sm">
                  {img.width && img.height ? (
                    <Image
                      src={img.url}
                      alt={img.alt ?? project.title}
                      width={img.width}
                      height={img.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full object-cover"
                    />
                  ) : (
                    <div
                      className={`relative w-full ${GALLERY_ASPECTS[i % GALLERY_ASPECTS.length]} bg-muted-bg`}
                    >
                      <Image
                        src={img.url}
                        alt={img.alt ?? project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </ImageReveal>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ——— Behind the scenes ——— */}
      {btsImages.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pt-24 md:px-16 md:pt-32">
          <FadeIn>
            <p className="mb-3 text-[11px] uppercase tracking-[0.4em] text-gold">
              Process
            </p>
            <h2 className="mb-12 font-display text-3xl font-medium md:text-5xl">
              Behind the Scenes
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {btsImages.map((img) => (
              <ImageReveal key={img.id} className="rounded-sm">
                <div className="relative aspect-[4/3] bg-muted-bg">
                  <Image
                    src={img.url}
                    alt={img.alt ?? `${project.title} — behind the scenes`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
                  />
                </div>
              </ImageReveal>
            ))}
          </div>
        </section>
      )}

      {/* ——— Related projects ——— */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl border-t border-border px-6 pt-24 md:px-16 md:pt-32">
          <div className="mb-12 flex items-end justify-between">
            <FadeIn>
              <p className="mb-3 text-[11px] uppercase tracking-[0.4em] text-gold">
                More {project.category.name}
              </p>
              <h2 className="font-display text-3xl font-medium md:text-5xl">
                Related Stories
              </h2>
            </FadeIn>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
            {related.map((rel, i) => (
              <FadeIn key={rel.id} delay={i * 0.1}>
                <Link
                  href={`/portfolio/${rel.slug}`}
                  data-cursor="View"
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-muted-bg">
                    <Image
                      src={rel.coverUrl}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-display text-xl font-medium transition-colors group-hover:text-gold">
                      {rel.title}
                    </h3>
                    <ArrowUpRight
                      size={16}
                      className="text-muted transition-colors group-hover:text-gold"
                    />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* ——— CTA ——— */}
      <section className="mx-auto max-w-5xl px-6 pt-28 text-center md:px-16 md:pt-40">
        <SplitTextReveal
          as="h2"
          text="Love this style? Let us create yours."
          className="font-display text-4xl font-medium leading-tight md:text-6xl"
        />
        <FadeIn delay={0.2}>
          <div className="mt-10">
            <MagneticButton>
              <Button asChild variant="gold" size="lg">
                <Link href="/book" data-cursor="Book">
                  Book a Session
                </Link>
              </Button>
            </MagneticButton>
          </div>
        </FadeIn>
      </section>
    </article>
  );
}
