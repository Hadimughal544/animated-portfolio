"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type MediaItem = {
  public_id: string;
  secure_url: string;
  width?: number;
  height?: number;
};

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      const data = await res.json();
      setItems(data.resources ?? data.items ?? []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const upload = async (file: File) => {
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
    if (!res.ok) {
      toast.error("Upload failed");
      return;
    }
    toast.success("Uploaded");
    load();
  };

  const remove = async (publicId: string) => {
    if (!confirm("Delete this asset?")) return;
    const res = await fetch("/api/admin/media", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId }),
    });
    if (!res.ok) {
      toast.error("Delete failed");
      return;
    }
    toast.success("Deleted");
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl">Media Library</h1>
        <label className="cursor-pointer rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-black">
          Upload
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) upload(file);
            }}
          />
        </label>
      </div>
      {loading ? (
        <p className="text-white/40">Loading…</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.public_id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.secure_url} alt="" className="aspect-square w-full object-cover" />
              <div className="flex gap-2 p-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(item.secure_url);
                    toast.success("URL copied");
                  }}
                >
                  Copy
                </Button>
                <Button size="sm" variant="ghost" onClick={() => remove(item.public_id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <p className="col-span-full text-white/40">No media yet — upload to Cloudinary</p>
          )}
        </div>
      )}
    </div>
  );
}
