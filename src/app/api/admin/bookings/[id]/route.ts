import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { bookingConfirmationEmail, sendMail } from "@/lib/email";

type Params = { params: Promise<{ id: string }> };

const patchSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"]),
  notes: z.string().optional().nullable(),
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

    const booking = await prisma.booking.update({
      where: { id },
      data: {
        status: parsed.data.status,
        notes: parsed.data.notes !== undefined ? parsed.data.notes : undefined,
      },
    });

    if (parsed.data.status === "CONFIRMED") {
      const confirm = bookingConfirmationEmail(
        booking.name,
        booking.eventType,
        booking.date.toLocaleDateString("en-US", { dateStyle: "long" })
      );
      await sendMail({
        to: booking.email,
        subject: confirm.subject,
        html: confirm.html,
      });
    }

    return NextResponse.json(booking);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to update booking" }, { status: 500 });
  }
}
