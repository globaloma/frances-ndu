import { NextResponse } from "next/server";
import { readBody, submit, text } from "@/lib/submissions";
import { emailPattern } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await readBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Hidden field that people never see. Bots that fill it in are ignored.
  if (text(body.extra)) return NextResponse.json({ ok: true });

  const email = text(body.email).toLowerCase();
  if (email.length > 254 || !emailPattern.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const ok = await submit(
    "newsletter_subscribers",
    { email },
    {
      subject: "New newsletter subscriber",
      replyTo: email,
      text: `${email} subscribed to the newsletter on your website.`,
    }
  );

  return ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "We could not subscribe you." }, { status: 502 });
}
