"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";

type Cat = { id: string; name: string };

export function PostForm({
  categories,
  initial,
}: {
  categories: Cat[];
  initial?: {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    coverUrl: string | null;
    coverPublicId?: string | null;
    status: "DRAFT" | "PUBLISHED";
    featured: boolean;
    categoryId: string | null;
    seoTitle: string | null;
    seoDescription: string | null;
  };
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [coverUrl, setCoverUrl] = useState(initial?.coverUrl ?? "");
  const [coverPublicId, setCoverPublicId] = useState(initial?.coverPublicId ?? "");
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">(initial?.status ?? "DRAFT");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? "");
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(initial ? `/api/admin/posts/${initial.id}` : "/api/admin/posts", {
      method: initial ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        slug: slug || undefined,
        excerpt: excerpt || null,
        content,
        coverUrl: coverUrl || null,
        coverPublicId: coverPublicId || null,
        status,
        featured,
        categoryId: categoryId || null,
        seoTitle: seoTitle || null,
        seoDescription: seoDescription || null,
      }),
    });
    setLoading(false);
    if (!res.ok) {
      toast.error("Save failed");
      return;
    }
    toast.success("Post saved");
    router.push("/admin/blog");
    router.refresh();
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label className="text-white/50">Title</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} required className="border-white/10 bg-black text-white" />
        </div>
        <div>
          <Label className="text-white/50">Slug</Label>
          <Input value={slug} onChange={(e) => setSlug(e.target.value)} className="border-white/10 bg-black text-white" />
        </div>
        <div className="md:col-span-2">
          <Label className="text-white/50">Excerpt</Label>
          <Input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="border-white/10 bg-black text-white" />
        </div>
        <div>
          <Label className="text-white/50">Cover URL</Label>
          <div className="flex gap-2">
            <Input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} className="border-white/10 bg-black text-white" />
            <label className="flex cursor-pointer items-center rounded-full bg-white/10 px-4 text-xs">
              Upload
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  try {
                    const dataUrl = await new Promise<string>((resolve, reject) => {
                      const reader = new FileReader();
                      reader.onload = () => resolve(String(reader.result));
                      reader.onerror = reject;
                      reader.readAsDataURL(file);
                    });
                    const res = await fetch("/api/admin/upload", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ file: dataUrl }),
                    });
                    if (!res.ok) throw new Error("Upload failed");
                    const up: { url: string; publicId: string } = await res.json();
                    setCoverUrl(up.url);
                    setCoverPublicId(up.publicId);
                    toast.success("Cover uploaded");
                  } catch {
                    toast.error("Upload failed");
                  }
                }}
              />
            </label>
          </div>
        </div>
        <div>
          <Label className="text-white/50">Category</Label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="flex h-11 w-full rounded-xl border border-white/10 bg-black px-4 text-sm text-white"
          >
            <option value="">None</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label className="text-white/50">Status</Label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
            className="flex h-11 w-full rounded-xl border border-white/10 bg-black px-4 text-sm text-white"
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </div>
        <div className="flex items-center gap-2 pt-6">
          <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
          <span className="text-sm">Featured</span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <Label className="text-white/50">Markdown content</Label>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            className="min-h-[360px] border-white/10 bg-black font-mono text-white"
          />
        </div>
        <div>
          <Label className="text-white/50">Preview</Label>
          <div className="prose-blog min-h-[360px] rounded-xl border border-white/10 bg-black/40 p-4">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content || "*Nothing to preview*"}</ReactMarkdown>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label className="text-white/50">SEO Title</Label>
          <Input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="border-white/10 bg-black text-white" />
        </div>
        <div>
          <Label className="text-white/50">SEO Description</Label>
          <Input value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="border-white/10 bg-black text-white" />
        </div>
      </div>

      <Button type="submit" variant="gold" disabled={loading}>
        {loading ? "Saving…" : "Save post"}
      </Button>
    </form>
  );
}
