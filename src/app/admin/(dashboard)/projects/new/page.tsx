import { prisma } from "@/lib/db";
import { ProjectForm } from "@/components/admin/project-form";

export default async function NewProjectPage() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl">New Project</h1>
      <ProjectForm categories={categories} />
    </div>
  );
}
