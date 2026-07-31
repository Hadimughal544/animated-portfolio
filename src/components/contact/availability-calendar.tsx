"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isBefore,
  isToday,
  startOfDay,
  startOfMonth,
} from "date-fns";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function AvailabilityCalendar({ bookedDates }: { bookedDates: string[] }) {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));

  const busy = useMemo(
    () => new Set(bookedDates.map((d) => format(new Date(d), "yyyy-MM-dd"))),
    [bookedDates]
  );

  const days = eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) });
  // Monday-first offset: getDay returns 0 for Sunday
  const leadingBlanks = (getDay(days[0]) + 6) % 7;
  const today = startOfDay(new Date());

  return (
    <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => setMonth((m) => addMonths(m, -1))}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <AnimatePresence mode="wait">
          <motion.p
            key={format(month, "yyyy-MM")}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="font-display text-2xl"
          >
            {format(month, "MMMM yyyy")}
          </motion.p>
        </AnimatePresence>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setMonth((m) => addMonths(m, 1))}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-[0.2em] text-muted">
        {WEEKDAYS.map((d) => (
          <span key={d} className="py-2">
            {d}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: leadingBlanks }).map((_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {days.map((day) => {
          const key = format(day, "yyyy-MM-dd");
          const isBusy = busy.has(key);
          const isPast = isBefore(day, today);
          return (
            <div
              key={key}
              title={isBusy ? "Booked" : isPast ? "Past date" : "Available"}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-xl text-sm transition",
                isPast && "text-muted/40",
                !isPast && !isBusy && "hover:bg-muted-bg",
                isBusy && "bg-gold/15 font-medium text-gold",
                isToday(day) && "ring-1 ring-gold"
              )}
            >
              {format(day, "d")}
              {isBusy && (
                <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-gold" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-6 border-t border-border pt-5 text-[11px] uppercase tracking-[0.2em] text-muted">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-gold" /> Booked
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border border-border bg-card" /> Available
        </span>
      </div>
    </div>
  );
}
