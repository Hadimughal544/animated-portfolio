import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

const patchSchema = z.object({
  id: z.string().min(1),
  approved: z.boolean(),
});

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const comments = await prisma.comment.findMany({
      where: { approved: false },
      include: { post: { select: { id: true, title: true, slug: true } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(comments);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const comment = await prisma.comment.update({
      where: { id: parsed.data.id },
      data: { approved: parsed.data.approved },
    });
    return NextResponse.json(comment);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to update comment" }, { status: 500 });
  }
}
