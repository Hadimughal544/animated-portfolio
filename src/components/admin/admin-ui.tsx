"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/* Shared class strings for the dark admin chrome */
export const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#111111] px-3.5 py-2.5 text-sm text-neutral-200 placeholder:text-neutral-600 outline-none transition-colors focus:border-gold/60 focus:ring-1 focus:ring-gold/40";

export const labelClass = "mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-500";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-black transition-all hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-50";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-transparent px-4 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50";

export const btnDanger =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50";

export const cardClass = "rounded-xl border border-white/[0.08] bg-[#0f0f0f] shadow-lg shadow-black/30";

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl font-semibold text-white">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function LoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-neutral-500">
      <Loader2 className="h-6 w-6 animate-spin text-gold" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  action,
}: {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className={cn(cardClass, "flex flex-col items-center justify-center gap-2 px-6 py-20 text-center")}>
      {icon && <div className="mb-2 text-neutral-600">{icon}</div>}
      <h3 className="text-lg font-medium text-neutral-300">{title}</h3>
      {description && <p className="max-w-sm text-sm text-neutral-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone: "gold" | "green" | "blue" | "red" | "neutral";
}) {
  const tones: Record<typeof tone, string> = {
    gold: "border-gold/30 bg-gold/10 text-gold",
    green: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    blue: "border-sky-500/30 bg-sky-500/10 text-sky-400",
    red: "border-red-500/30 bg-red-500/10 text-red-400",
    neutral: "border-white/10 bg-white/5 text-neutral-400",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide",
        tones[tone]
      )}
    >
      {label}
    </span>
  );
}

export function AdminTable({
  headers,
  children,
}: {
  headers: string[];
  children: React.ReactNode;
}) {
  return (
    <div className={cn(cardClass, "overflow-x-auto")}>
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/[0.08]">
            {headers.map((h) => (
              <th
                key={h}
                className="whitespace-nowrap px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">{children}</tbody>
      </table>
    </div>
  );
}

export function NewLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={btnPrimary}>
      {label}
    </Link>
  );
}
