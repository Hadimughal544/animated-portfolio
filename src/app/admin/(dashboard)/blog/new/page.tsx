import { prisma } from "@/lib/db";
import { PostForm } from "@/components/admin/post-form";

export default async function NewPostPage() {
  const categories = await prisma.postCategory.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl">New Post</h1>
      <PostForm categories={categories} />
    </div>
  );
}
