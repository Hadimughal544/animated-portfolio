import Link from "next/link";
import { prisma } from "@/lib/db";
import { PostDeleteButton } from "@/components/admin/post-delete-button";
import { formatDate } from "@/lib/utils";

export default async function AdminBlogPage() {
  const posts = await prisma.post.findMany({
    include: { category: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl">Blog</h1>
        <Link href="/admin/blog/new" className="rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-black">
          New Post
        </Link>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-white/10 bg-white/5 text-[10px] uppercase tracking-[0.2em] text-white/40">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id} className="border-b border-white/5">
                <td className="px-4 py-3">{p.title}</td>
                <td className="px-4 py-3 text-white/60">{p.status}</td>
                <td className="px-4 py-3 text-white/60">{formatDate(p.updatedAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-3">
                    <Link href={`/admin/blog/${p.id}/edit`} className="text-gold hover:underline">
                      Edit
                    </Link>
                    <PostDeleteButton id={p.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
