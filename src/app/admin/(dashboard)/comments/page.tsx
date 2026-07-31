"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type Comment = {
  id: string;
  name: string;
  email: string;
  body: string;
  approved: boolean;
  post?: { title: string; slug: string };
};

export default function AdminCommentsPage() {
  const [items, setItems] = useState<Comment[]>([]);

  const load = () =>
    fetch("/api/admin/comments")
      .then((r) => r.json())
      .then((d) => setItems(Array.isArray(d) ? d : d.comments ?? []));

  useEffect(() => {
    load();
  }, []);

  const setApproved = async (id: string, approved: boolean) => {
    const res = await fetch("/api/admin/comments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, approved }),
    });
    if (!res.ok) {
      toast.error("Failed");
      return;
    }
    toast.success(approved ? "Approved" : "Rejected");
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl">Comments</h1>
      <div className="space-y-4">
        {items.map((c) => (
          <div key={c.id} className="rounded-2xl border border-white/10 bg-[#0d0d0d] p-5">
            <p className="text-xs text-gold">{c.post?.title ?? "Post"}</p>
            <p className="mt-1 font-medium">
              {c.name} <span className="text-white/40">({c.email})</span>
            </p>
            <p className="mt-2 text-sm text-white/70">{c.body}</p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="gold" onClick={() => setApproved(c.id, true)}>
                Approve
              </Button>
              <Button size="sm" variant="outline" onClick={() => setApproved(c.id, false)}>
                Reject
              </Button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-white/40">No pending comments</p>}
      </div>
    </div>
  );
}
