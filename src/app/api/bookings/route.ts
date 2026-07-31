import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { bookingSchema } from "@/lib/validations";
import { bookingAdminEmail, bookingConfirmationEmail, sendMail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const data = parsed.data;
    const booking = await prisma.booking.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        phone: data.phone,
        eventType: data.eventType,
        date: new Date(data.date),
        time: data.time,
        location: data.location,
        budget: data.budget,
        message: data.message,
      },
    });

    const admin = bookingAdminEmail({
      ...data,
      date: data.date,
    });
    const confirm = bookingConfirmationEmail(data.name, data.eventType, data.date);

    await Promise.all([
      sendMail({
        to: process.env.ADMIN_EMAIL ?? data.email,
        subject: admin.subject,
        html: admin.html,
      }),
      sendMail({
        to: data.email,
        subject: confirm.subject,
        html: confirm.html,
      }),
    ]);

    return NextResponse.json({ ok: true, id: booking.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}
