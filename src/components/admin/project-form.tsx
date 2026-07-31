"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import {
  btnGhost,
  btnPrimary,
  cardClass,
  inputClass,
  labelClass,
  PageHeader,
} from "@/components/admin/admin-ui";
import { uploadFile } from "@/lib/upload-client";

export type CategoryOption = { id: string; name: string };

export type ProjectImageItem = {
  uid: string;
  url: string;
  publicId?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
};

export type ProjectFormData = {
  id?: string;
  title: string;
  slug: string;
  description: string;
  coverUrl: string;
  coverPublicId?: string | null;
  camera?: string | null;
  lens?: string | null;
  location?: string | null;
  client?: string | null;
  year?: number | null;
  featured: boolean;
  published: boolean;
  categoryId: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  images: Omit<ProjectImageItem, "uid">[];
};

function SortableImageRow({
  image,
  onRemove,
  onAltChange,
}: {
  image: ProjectImageItem;
  onRemove: () => void;
  onAltChange: (alt: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: image.uid,
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-3 rounded-lg border border-white/[0.08] bg-[#141414] p-2.5 ${
        isDragging ? "z-10 opacity-80 ring-1 ring-gold/50" : ""
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="cursor-grab touch-none p-1 text-neutral-600 hover:text-neutral-300 active:cursor-grabbing"
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-4.5 w-4.5" />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.url} alt={image.alt ?? ""} className="h-14 w-20 shrink-0 rounded-md object-cover" />
      <input
        value={image.alt ?? ""}
        onChange={(e) => onAltChange(e.target.value)}
        placeholder="Alt text (optional)"
        className={`${inputClass} py-2`}
      />
      <button
        type="button"
        onClick={onRemove}
        className="shrink-0 rounded-lg p-2 text-neutral-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
        aria-label="Remove image"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ProjectForm({
  categories,
  project,
}: {
  categories: CategoryOption[];
  project?: ProjectFormData;
}) {
  const router = useRouter();
  const isEdit = Boolean(project?.id);

  const [form, setForm] = useState({
    title: project?.title ?? "",
    slug: project?.slug ?? "",
    description: project?.description ?? "",
    coverUrl: project?.coverUrl ?? "",
    coverPublicId: project?.coverPublicId ?? null,
    camera: project?.camera ?? "",
    lens: project?.lens ?? "",
    location: project?.location ?? "",
    client: project?.client ?? "",
    year: project?.year != null ? String(project.year) : "",
    featured: project?.featured ?? false,
    published: project?.published ?? true,
    categoryId: project?.categoryId ?? categories[0]?.id ?? "",
    seoTitle: project?.seoTitle ?? "",
    seoDescription: project?.seoDescription ?? "",
  });

  const [images, setImages] = useState<ProjectImageItem[]>(
    (project?.images ?? []).map((img) => ({ ...img, uid: crypto.randomUUID() }))
  );

  const [coverUploading, setCoverUploading] = useState(false);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setCoverUploading(true);
    try {
      const result = await uploadFile(file, "photographer-portfolio/projects");
      setForm((prev) => ({ ...prev, coverUrl: result.url, coverPublicId: result.publicId }));
      toast.success("Cover uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setCoverUploading(false);
    }
  }

  async function handleGalleryUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;
    setGalleryUploading(true);
    try {
      for (const file of files) {
        const result = await uploadFile(file, "photographer-portfolio/projects");
        setImages((prev) => [
          ...prev,
          {
            uid: crypto.randomUUID(),
            url: result.url,
            publicId: result.publicId,
            width: result.width,
            height: result.height,
            alt: "",
          },
        ]);
      }
      toast.success(`${files.length} image${files.length > 1 ? "s" : ""} uploaded`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setGalleryUploading(false);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setImages((prev) => {
      const oldIndex = prev.findIndex((img) => img.uid === active.id);
      const newIndex = prev.findIndex((img) => img.uid === over.id);
      return arrayMove(prev, oldIndex, newIndex);
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.coverUrl) {
      toast.error("Please upload a cover image");
      return;
    }
    if (!form.categoryId) {
      toast.error("Please select a category");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        slug: form.slug.trim() || undefined,
        description: form.description,
        coverUrl: form.coverUrl,
        coverPublicId: form.coverPublicId || null,
        camera: form.camera.trim() || null,
        lens: form.lens.trim() || null,
        location: form.location.trim() || null,
        client: form.client.trim() || null,
        year: form.year.trim() ? Number(form.year) : null,
        featured: form.featured,
        published: form.published,
        categoryId: form.categoryId,
        seoTitle: form.seoTitle.trim() || null,
        seoDescription: form.seoDescription.trim() || null,
        images: images.map((img, i) => ({
          url: img.url,
          publicId: img.publicId ?? null,
          alt: img.alt?.trim() || null,
          width: img.width ?? null,
          height: img.height ?? null,
          sortOrder: i,
        })),
      };

      const res = await fetch(isEdit ? `/api/admin/projects/${project!.id}` : "/api/admin/projects", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(typeof body?.error === "string" ? body.error : "Failed to save project");
      }
      toast.success(isEdit ? "Project updated" : "Project created");
      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save project");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <PageHeader
        title={isEdit ? "Edit Project" : "New Project"}
        subtitle={isEdit ? form.title : "Add a new project to your portfolio"}
      />

      <div className="space-y-6">
        {/* Basics */}
        <section className={`${cardClass} p-6`}>
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-neutral-400">Basics</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Golden Hour Wedding"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Slug</label>
              <input
                value={form.slug}
                onChange={(e) => set("slug", e.target.value)}
                placeholder="auto-generated from title"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Description *</label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Tell the story behind this project…"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Category *</label>
              <select
                required
                value={form.categoryId}
                onChange={(e) => set("categoryId", e.target.value)}
                className={inputClass}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end gap-6 pb-2">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-neutral-300">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => set("featured", e.target.checked)}
                  className="h-4 w-4 accent-[#d4af37]"
                />
                Featured
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-neutral-300">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => set("published", e.target.checked)}
                  className="h-4 w-4 accent-[#d4af37]"
                />
                Published
              </label>
            </div>
          </div>
        </section>

        {/* Cover */}
        <section className={`${cardClass} p-6`}>
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-neutral-400">Cover image</h2>
          <div className="flex flex-wrap items-start gap-5">
            {form.coverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={form.coverUrl}
                alt="Cover preview"
                className="h-36 w-56 rounded-lg border border-white/10 object-cover"
              />
            ) : (
              <div className="flex h-36 w-56 items-center justify-center rounded-lg border border-dashed border-white/15 text-neutral-600">
                <ImagePlus className="h-8 w-8" />
              </div>
            )}
            <div>
              <input ref={coverInputRef} type="file" accept="image/*" hidden onChange={handleCoverUpload} />
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                disabled={coverUploading}
                className={btnGhost}
              >
                {coverUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                {form.coverUrl ? "Replace cover" : "Upload cover"}
              </button>
              <p className="mt-2 text-xs text-neutral-600">JPEG or PNG, ideally 3:2 landscape.</p>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className={`${cardClass} p-6`}>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Gallery ({images.length})
            </h2>
            <div>
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleGalleryUpload}
              />
              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                disabled={galleryUploading}
                className={btnGhost}
              >
                {galleryUploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ImagePlus className="h-4 w-4" />
                )}
                Add images
              </button>
            </div>
          </div>

          {images.length === 0 ? (
            <p className="py-6 text-center text-sm text-neutral-600">
              No gallery images yet. Upload images and drag to reorder.
            </p>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={images.map((img) => img.uid)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {images.map((img) => (
                    <SortableImageRow
                      key={img.uid}
                      image={img}
                      onRemove={() => setImages((prev) => prev.filter((i) => i.uid !== img.uid))}
                      onAltChange={(alt) =>
                        setImages((prev) => prev.map((i) => (i.uid === img.uid ? { ...i, alt } : i)))
                      }
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </section>

        {/* Shoot details */}
        <section className={`${cardClass} p-6`}>
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-neutral-400">Shoot details</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={labelClass}>Camera</label>
              <input
                value={form.camera}
                onChange={(e) => set("camera", e.target.value)}
                placeholder="Canon EOS R5"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Lens</label>
              <input
                value={form.lens}
                onChange={(e) => set("lens", e.target.value)}
                placeholder="RF 50mm f/1.2"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Location</label>
              <input
                value={form.location}
                onChange={(e) => set("location", e.target.value)}
                placeholder="Lahore, Pakistan"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Client</label>
              <input
                value={form.client}
                onChange={(e) => set("client", e.target.value)}
                placeholder="Client name"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Year</label>
              <input
                type="number"
                min={1990}
                max={2100}
                value={form.year}
                onChange={(e) => set("year", e.target.value)}
                placeholder="2026"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* SEO */}
        <section className={`${cardClass} p-6`}>
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-neutral-400">SEO</h2>
          <div className="space-y-5">
            <div>
              <label className={labelClass}>SEO title</label>
              <input
                value={form.seoTitle}
                onChange={(e) => set("seoTitle", e.target.value)}
                placeholder="Defaults to project title"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>SEO description</label>
              <textarea
                rows={2}
                value={form.seoDescription}
                onChange={(e) => set("seoDescription", e.target.value)}
                placeholder="Short summary for search engines"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={saving} className={btnPrimary}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {isEdit ? "Save changes" : "Create project"}
          </button>
          <button type="button" onClick={() => router.push("/admin/projects")} className={btnGhost}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
