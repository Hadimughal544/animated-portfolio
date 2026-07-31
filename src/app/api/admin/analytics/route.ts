import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    const [
      projectCount,
      bookingCount,
      messageCount,
      postCount,
      subscriberCount,
      totalViews,
      recentViews,
      bookingsByStatus,
      categories,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.booking.count(),
      prisma.contactMessage.count(),
      prisma.post.count(),
      prisma.newsletterSubscriber.count({ where: { active: true } }),
      prisma.pageView.count(),
      prisma.pageView.findMany({
        where: { createdAt: { gte: thirtyDaysAgo } },
        select: { createdAt: true },
      }),
      prisma.booking.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      prisma.category.findMany({
        select: { name: true, _count: { select: { projects: true } } },
        orderBy: { sortOrder: "asc" },
      }),
    ]);

    // Build a zero-filled series for the last 30 days, then fill from page views.
    const viewsByDay: { date: string; views: number }[] = [];
    const dayIndex = new Map<string, number>();
    for (let i = 0; i < 31; i++) {
      const d = new Date(thirtyDaysAgo);
      d.setDate(d.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      dayIndex.set(key, viewsByDay.length);
      viewsByDay.push({ date: key, views: 0 });
    }
    for (const view of recentViews) {
      const key = view.createdAt.toISOString().slice(0, 10);
      const idx = dayIndex.get(key);
      if (idx !== undefined) viewsByDay[idx].views++;
    }

    return NextResponse.json({
      counts: {
        projects: projectCount,
        bookings: bookingCount,
        messages: messageCount,
        posts: postCount,
        subscribers: subscriberCount,
        totalViews,
      },
      viewsByDay,
      bookingsByStatus: bookingsByStatus.map((b) => ({
        status: b.status,
        count: b._count._all,
      })),
      projectsPerCategory: categories.map((c) => ({
        category: c.name,
        count: c._count.projects,
      })),
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
