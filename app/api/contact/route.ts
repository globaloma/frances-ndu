import { NextResponse } from "next/server";
import { readBody, submit, text } from "@/lib/submissions";
import { emailPattern } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await readBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Hidden field that people never see. Bots that fill it in are ignored.
  if (text(body.extra)) return NextResponse.json({ ok: true });

  const name = text(body.name).replace(/\s+/g, " ");
  const email = text(body.email);
  const phone = text(body.phone);
  const interest = text(body.interest);
  const message = text(body.message);

  if (!name || !message || !emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Please check your name, email address and message." },
      { status: 400 }
    );
  }
  if (
    name.length > 200 ||
    email.length > 254 ||
    phone.length > 50 ||
    interest.length > 200 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { error: "One of your answers is too long. Please shorten it and try again." },
      { status: 400 }
    );
  }

  const ok = await submit(
    "contact_submissions",
    { name, email, phone: phone || null, interest: interest || null, message },
    {
      subject: `New website enquiry from ${name}`,
      replyTo: email,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not given"}`,
        `Area of interest: ${interest || "Not given"}`,
        "",
        message,
        "",
        "Reply to this email to answer them directly.",
      ].join("\n"),
    }
  );

  return ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Your message could not be sent." }, { status: 502 });
}
