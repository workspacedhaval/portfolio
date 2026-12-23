import "server-only";
import nodemailer from "nodemailer";
import type { ContactValues } from "@/lib/contact";

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ENTITIES[character]);

const formatDate = (date: Date) =>
  `${new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(date)} IST`;

function buildHtml({ name, email, message }: ContactValues, submitted: string) {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:10px 24px 10px 0;color:#66716c;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:10px 0;color:#0d1211">${value}</td></tr>`;
  return `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#f2f5f4;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6">
<div style="max-width:560px;margin:0 auto;padding:32px;background:#ffffff;border-top:3px solid #14b8a3">
<h1 style="margin:0 0 16px;font-size:20px;color:#0d1211">New contact form message</h1>
<table role="presentation" style="border-collapse:collapse;width:100%">
${row("Name", escapeHtml(name))}
${row("Email", `<a href="mailto:${escapeHtml(encodeURIComponent(email))}" style="color:#0b7f71">${escapeHtml(email)}</a>`)}
${row("Submitted", escapeHtml(submitted))}
${row("Message", escapeHtml(message).replace(/\n/g, "<br>"))}
</table>
</div>
</body>
</html>`;
}

/**
 * Tells the site owner about a saved message. Visitor input goes in the body
 * only: every header (from, to, subject) is fixed, so nothing can be injected.
 * That is also why there is no Reply-To; the address in the body is a link.
 */
export async function sendContactNotification(contact: ContactValues, submittedAt: Date): Promise<void> {
  const { EMAIL_USER, EMAIL_PASS, ADMIN_EMAIL } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS || !ADMIN_EMAIL) {
    throw new Error("EMAIL_USER, EMAIL_PASS and ADMIN_EMAIL must all be set");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const submitted = formatDate(submittedAt);
  await transporter.sendMail({
    from: { name: "Portfolio contact form", address: EMAIL_USER },
    to: ADMIN_EMAIL,
    subject: "New message from your portfolio",
    text: `Name: ${contact.name}\nEmail: ${contact.email}\nSubmitted: ${submitted}\n\n${contact.message}`,
    html: buildHtml(contact, submitted),
    disableFileAccess: true,
    disableUrlAccess: true,
  });
}
