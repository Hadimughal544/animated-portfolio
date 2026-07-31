import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { projectSchema } from "@/lib/validations";
import { makeSlug } from "@/lib/constants";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const projects = await prisma.project.findMany({
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" } },
        tags: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(projects);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { tagIds, images, ...data } = parsed.data;
    const slug = data.slug ?? makeSlug(data.title);

    const project = await prisma.project.create({
      data: {
        ...data,
        slug,
        tags: tagIds?.length ? { connect: tagIds.map((id) => ({ id })) } : undefined,
        images: images?.length
          ? {
              create: images.map((img, i) => ({
                ...img,
                sortOrder: img.sortOrder ?? i,
              })),
            }
          : undefined,
      },
      include: { category: true, images: true, tags: true },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
