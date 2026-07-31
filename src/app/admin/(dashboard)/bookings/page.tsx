"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

type Booking = {
  id: string;
  name: string;
  email: string;
  eventType: string;
  date: string;
  status: string;
  location: string | null;
  budget: string | null;
};

const STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];

export default function AdminBookingsPage() {
  const [items, setItems] = useState<Booking[]>([]);

  const load = () =>
    fetch("/api/admin/bookings")
      .then((r) => r.json())
      .then((d) => setItems(Array.isArray(d) ? d : d.bookings ?? []));

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      toast.error("Update failed");
      return;
    }
    toast.success("Status updated");
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl">Bookings</h1>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-white/10 bg-white/5 text-[10px] uppercase tracking-[0.2em] text-white/40">
            <tr>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b.id} className="border-b border-white/5">
                <td className="px-4 py-3">
                  <div>{b.name}</div>
                  <div className="text-xs text-white/40">{b.email}</div>
                </td>
                <td className="px-4 py-3">{b.eventType}</td>
                <td className="px-4 py-3">{formatDate(b.date)}</td>
                <td className="px-4 py-3 text-white/60">{b.location ?? "—"}</td>
                <td className="px-4 py-3">
                  <select
                    value={b.status}
                    onChange={(e) => updateStatus(b.id, e.target.value)}
                    className="rounded-lg border border-white/10 bg-black px-2 py-1 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-white/40">
                  No bookings
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
