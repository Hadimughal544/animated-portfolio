import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { deleteImage, listMedia } from "@/lib/cloudinary";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const { searchParams } = new URL(req.url);
    const folder = searchParams.get("folder") ?? undefined;
    const cursor = searchParams.get("cursor") ?? undefined;

    const result = await listMedia({ folder, nextCursor: cursor });
    return NextResponse.json({
      resources: result.resources,
      nextCursor: result.next_cursor ?? null,
      totalCount: result.total_count,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to list media" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    if (typeof body.publicId !== "string" || !body.publicId) {
      return NextResponse.json({ error: "Missing publicId" }, { status: 400 });
    }

    await deleteImage(body.publicId);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to delete media" }, { status: 500 });
  }
}
