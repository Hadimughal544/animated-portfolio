import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { postSchema } from "@/lib/validations";
import { makeSlug } from "@/lib/constants";

function calcReadingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const posts = await prisma.post.findMany({
      include: { category: true, tags: true, _count: { select: { comments: true } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(posts);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    const parsed = postSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { tagIds, ...data } = parsed.data;
    const slug = data.slug ?? makeSlug(data.title);

    const post = await prisma.post.create({
      data: {
        ...data,
        slug,
        readingTime: calcReadingTime(data.content),
        publishedAt: data.status === "PUBLISHED" ? new Date() : null,
        tags: tagIds?.length ? { connect: tagIds.map((id) => ({ id })) } : undefined,
      },
      include: { category: true, tags: true },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
