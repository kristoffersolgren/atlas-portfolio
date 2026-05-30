import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/data/site";

const resend = new Resend(process.env.RESEND_API_KEY);

// Resend's shared sender works without a verified domain and can deliver to the
// account owner — perfect for a personal contact form. Swap to an address on a
// verified domain once one is set up.
const FROM = `${site.name} Portfolio <onboarding@resend.dev>`;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { name, email, message, company } = parsed.data;

  // Honeypot tripped — pretend success so bots don't learn they were filtered.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  const to = process.env.CONTACT_EMAIL;
  if (!to) {
    console.error("CONTACT_EMAIL is not set.");
    return NextResponse.json({ error: "Server is misconfigured." }, { status: 500 });
  }

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to,
      replyTo: email,
      subject: `New message from ${name} — ${site.name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.6; color: #111;">
          <p style="margin: 0 0 4px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #777;">
            New message via ${site.name}
          </p>
          <p style="margin: 0 0 16px;"><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p>
          <div style="white-space: pre-wrap; padding: 16px; border-radius: 8px; background: #f5f5f5;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Could not send the message." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Unexpected error sending contact email:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

/** Minimal HTML escaping so visitor input can't inject markup into the email. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
