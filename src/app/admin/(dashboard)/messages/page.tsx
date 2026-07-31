"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: string;
};

export default function AdminMessagesPage() {
  const [items, setItems] = useState<Message[]>([]);
  const [reply, setReply] = useState<Record<string, string>>({});

  const load = () =>
    fetch("/api/admin/messages")
      .then((r) => r.json())
      .then((d) => setItems(Array.isArray(d) ? d : d.messages ?? []));

  useEffect(() => {
    load();
  }, []);

  const patch = async (id: string, body: Record<string, string>) => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      toast.error("Failed");
      return;
    }
    toast.success("Updated");
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl">Messages</h1>
      <div className="space-y-4">
        {items.map((m) => (
          <div key={m.id} className="rounded-2xl border border-white/10 bg-[#0d0d0d] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium">{m.name}</p>
                <p className="text-xs text-white/40">{m.email}</p>
                <p className="mt-1 text-sm text-gold">{m.subject ?? "No subject"}</p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-white/40">{m.status}</span>
            </div>
            <p className="mt-3 text-sm text-white/70 whitespace-pre-wrap">{m.message}</p>
            <div className="mt-4 space-y-2">
              <Textarea
                placeholder="Reply…"
                value={reply[m.id] ?? ""}
                onChange={(e) => setReply((s) => ({ ...s, [m.id]: e.target.value }))}
                className="border-white/10 bg-black text-white"
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="gold"
                  onClick={() => patch(m.id, { status: "REPLIED", reply: reply[m.id] ?? "" })}
                >
                  Send reply
                </Button>
                <Button size="sm" variant="outline" onClick={() => patch(m.id, { status: "ARCHIVED" })}>
                  Archive
                </Button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-white/40">No messages</p>}
      </div>
    </div>
  );
}
