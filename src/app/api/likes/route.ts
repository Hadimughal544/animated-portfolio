import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { imageId } = await req.json();
    if (!imageId) return NextResponse.json({ error: "Missing imageId" }, { status: 400 });
    const image = await prisma.projectImage.update({
      where: { id: imageId },
      data: { likes: { increment: 1 } },
    });
    return NextResponse.json({ likes: image.likes });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
