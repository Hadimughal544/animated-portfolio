"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";

type Testimonial = {
  id: string;
  name: string;
  role: string | null;
  avatarUrl: string | null;
  rating: number;
  quote: string;
  visible: boolean;
};

const empty = { name: "", role: "", avatarUrl: "", rating: 5, quote: "", visible: true };

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = () =>
    fetch("/api/admin/testimonials")
      .then((r) => r.json())
      .then((d) => setItems(Array.isArray(d) ? d : d.testimonials ?? []));

  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    const payload = {
      name: form.name,
      role: form.role || null,
      avatarUrl: form.avatarUrl || null,
      rating: Number(form.rating),
      quote: form.quote,
      visible: form.visible,
    };
    const res = await fetch(
      editingId ? `/api/admin/testimonials/${editingId}` : "/api/admin/testimonials",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    if (!res.ok) {
      toast.error("Save failed");
      return;
    }
    toast.success("Saved");
    setForm(empty);
    setEditingId(null);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete testimonial?")) return;
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    toast.success("Deleted");
    load();
  };

  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl">Testimonials</h1>

      <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#0d0d0d] p-5 md:grid-cols-2">
        <div>
          <Label className="text-white/50">Name</Label>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border-white/10 bg-black text-white"
          />
        </div>
        <div>
          <Label className="text-white/50">Role</Label>
          <Input
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="border-white/10 bg-black text-white"
          />
        </div>
        <div className="md:col-span-2">
          <Label className="text-white/50">Quote</Label>
          <Textarea
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
            className="border-white/10 bg-black text-white"
          />
        </div>
        <div>
          <Label className="text-white/50">Avatar URL</Label>
          <Input
            value={form.avatarUrl}
            onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
            className="border-white/10 bg-black text-white"
          />
        </div>
        <div>
          <Label className="text-white/50">Rating</Label>
          <Input
            type="number"
            min={1}
            max={5}
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            className="border-white/10 bg-black text-white"
          />
        </div>
        <div className="md:col-span-2">
          <Button variant="gold" onClick={save}>
            {editingId ? "Update" : "Create"}
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {items.map((t) => (
          <div key={t.id} className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-white/10 p-4">
            <div>
              <p className="font-medium">{t.name}</p>
              <p className="text-xs text-white/40">{t.role}</p>
              <p className="mt-2 text-sm text-white/70 line-clamp-2">{t.quote}</p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setEditingId(t.id);
                  setForm({
                    name: t.name,
                    role: t.role ?? "",
                    avatarUrl: t.avatarUrl ?? "",
                    rating: t.rating,
                    quote: t.quote,
                    visible: t.visible,
                  });
                }}
              >
                Edit
              </Button>
              <Button size="sm" variant="ghost" onClick={() => remove(t.id)}>
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
