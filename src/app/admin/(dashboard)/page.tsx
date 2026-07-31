"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";

type Analytics = {
  counts: {
    projects: number;
    bookings: number;
    messages: number;
    posts: number;
    subscribers: number;
    totalViews: number;
  };
  viewsByDay: { date: string; views: number }[];
  bookingsByStatus: { status: string; count: number }[];
  projectsPerCategory: { category: string; count: number }[];
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<Analytics | null>(null);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  if (!data?.counts) {
    return <p className="text-white/50">Loading analytics…</p>;
  }

  const stats = [
    { label: "Projects", value: data.counts.projects },
    { label: "Views", value: data.counts.totalViews },
    { label: "Bookings", value: data.counts.bookings },
    { label: "Messages", value: data.counts.messages },
    { label: "Posts", value: data.counts.posts },
    { label: "Subscribers", value: data.counts.subscribers },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl">Dashboard</h1>
        <p className="mt-1 text-sm text-white/50">Studio performance overview</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="border-white/10 bg-[#0d0d0d]">
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">{s.label}</p>
            <p className="mt-2 font-display text-4xl text-gold">{s.value.toLocaleString()}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-[#0d0d0d]">
          <p className="mb-4 text-sm text-white/60">Views — last 30 days</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.viewsByDay}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="date" tick={{ fill: "#888", fontSize: 10 }} hide />
                <YAxis tick={{ fill: "#888", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "#111", border: "1px solid #333" }} />
                <Line type="monotone" dataKey="views" stroke="#D4AF37" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-white/10 bg-[#0d0d0d]">
          <p className="mb-4 text-sm text-white/60">Bookings by status</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.bookingsByStatus}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="status" tick={{ fill: "#888", fontSize: 10 }} />
                <YAxis tick={{ fill: "#888", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "#111", border: "1px solid #333" }} />
                <Bar dataKey="count" fill="#D4AF37" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-white/10 bg-[#0d0d0d] lg:col-span-2">
          <p className="mb-4 text-sm text-white/60">Projects per category</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.projectsPerCategory}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="category" tick={{ fill: "#888", fontSize: 10 }} />
                <YAxis tick={{ fill: "#888", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "#111", border: "1px solid #333" }} />
                <Bar dataKey="count" fill="#D4AF37" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
