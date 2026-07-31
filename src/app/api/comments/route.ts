import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { commentSchema } from "@/lib/validations";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = commentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const comment = await prisma.comment.create({
      data: {
        postId: parsed.data.postId,
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        body: parsed.data.body,
        approved: false,
      },
    });
    return NextResponse.json({ ok: true, id: comment.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
