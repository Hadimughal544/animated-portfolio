import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { sendMail } from "@/lib/email";

type Params = { params: Promise<{ id: string }> };

const patchSchema = z.object({
  status: z.enum(["NEW", "REPLIED", "ARCHIVED"]),
  reply: z.string().optional().nullable(),
});

export async function PATCH(req: Request, { params }: Params) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const message = await prisma.contactMessage.update({
      where: { id },
      data: {
        status: parsed.data.status,
        reply: parsed.data.reply !== undefined ? parsed.data.reply : undefined,
      },
    });

    if (parsed.data.reply) {
      await sendMail({
        to: message.email,
        subject: `Re: ${message.subject ?? "Your message"}`,
        html: `<p>Hi ${message.name},</p><p>${parsed.data.reply.replace(/\n/g, "<br/>")}</p><p>— Muhammad Haider Studio</p>`,
      });
    }

    return NextResponse.json(message);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
  }
}
