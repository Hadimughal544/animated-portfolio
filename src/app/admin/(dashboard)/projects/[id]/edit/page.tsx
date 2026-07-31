import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ProjectForm } from "@/components/admin/project-form";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [project, categories] = await Promise.all([
    prisma.project.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!project) notFound();

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl">Edit Project</h1>
      <ProjectForm
        categories={categories}
        project={{
          id: project.id,
          title: project.title,
          slug: project.slug,
          description: project.description,
          coverUrl: project.coverUrl,
          coverPublicId: project.coverPublicId,
          categoryId: project.categoryId,
          featured: project.featured,
          published: project.published,
          camera: project.camera,
          lens: project.lens,
          location: project.location,
          client: project.client,
          year: project.year,
          seoTitle: project.seoTitle,
          seoDescription: project.seoDescription,
          images: project.images.map((img) => ({
            url: img.url,
            publicId: img.publicId,
            alt: img.alt,
            width: img.width,
            height: img.height,
          })),
        }}
      />
    </div>
  );
}
