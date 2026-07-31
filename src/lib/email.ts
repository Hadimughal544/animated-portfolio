import nodemailer from "nodemailer";

type MailPayload = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};

function getTransporter() {
  const host = process.env.SMTP_HOST;
  if (!host) return null;

  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function sendMail(payload: MailPayload) {
  const transporter = getTransporter();
  const from = process.env.SMTP_FROM ?? process.env.ADMIN_EMAIL ?? "noreply@localhost";

  if (!transporter) {
    console.log("[email:dev]", { from, ...payload });
    return { ok: true, preview: true };
  }

  await transporter.sendMail({ from, ...payload });
  return { ok: true };
}

export function bookingAdminEmail(data: {
  name: string;
  email: string;
  phone?: string | null;
  eventType: string;
  date: string;
  time?: string | null;
  location?: string | null;
  budget?: string | null;
  message?: string | null;
}) {
  return {
    subject: `New booking request — ${data.eventType}`,
    html: `
      <h2>New Booking</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone ?? "—"}</p>
      <p><strong>Event:</strong> ${data.eventType}</p>
      <p><strong>Date:</strong> ${data.date} ${data.time ?? ""}</p>
      <p><strong>Location:</strong> ${data.location ?? "—"}</p>
      <p><strong>Budget:</strong> ${data.budget ?? "—"}</p>
      <p><strong>Message:</strong> ${data.message ?? "—"}</p>
    `,
  };
}

export function bookingConfirmationEmail(name: string, eventType: string, date: string) {
  return {
    subject: "We received your booking request",
    html: `
      <p>Hi ${name},</p>
      <p>Thank you for requesting a <strong>${eventType}</strong> session on <strong>${date}</strong>.</p>
      <p>Muhammad Haider will review your request and get back to you shortly.</p>
      <p>— Muhammad Haider Studio</p>
    `,
  };
}

export function contactAdminEmail(data: {
  name: string;
  email: string;
  subject?: string | null;
  message: string;
}) {
  return {
    subject: `Contact: ${data.subject ?? "New message"}`,
    html: `
      <h2>Contact Message</h2>
      <p><strong>From:</strong> ${data.name} (${data.email})</p>
      <p><strong>Subject:</strong> ${data.subject ?? "—"}</p>
      <p>${data.message.replace(/\n/g, "<br/>")}</p>
    `,
  };
}
