"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { serviceLinks } from "@/data/navigation";
import { postForm } from "@/lib/post-form";
import { emailPattern } from "@/lib/validation";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Honeypot } from "./honeypot";

type State = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const interests = [
  ...serviceLinks.map((s) => s.label),
  "Programmes and Events",
  "Other Enquiries",
];

const fieldBase =
  "min-h-13 w-full border-2 border-ink/15 bg-white px-4 py-3 text-base transition-colors placeholder:text-ink-soft/70 focus:border-navy focus:outline-none";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");
  const [extra, setExtra] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: interests[0],
    message: "",
  });

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key as keyof Errors]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  }

  function validate(): boolean {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!emailPattern.test(form.email.trim())) next.email = "That email does not look right.";
    if (!form.message.trim()) next.message = "Please add a short message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) {
      setState("error");
      return;
    }
    setState("loading");
    const error = await postForm("/api/contact", { ...form, extra });
    if (error) {
      setSubmitError(error);
      setState("error");
      return;
    }
    setState("success");
  }

  if (state === "success") {
    return (
      <div className="petal bg-mist p-8 sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
          <Check className="h-7 w-7" strokeWidth={1.8} />
        </span>
        <h3 className="title-md mt-6">Thank you for your message</h3>
        <p className="mt-3 max-w-md">
          Your enquiry has been sent and we will be in touch. If you would like a
          quicker reply, you can also reach Frances on WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ name: "", email: "", phone: "", interest: interests[0], message: "" });
            setState("idle");
          }}
          className="mt-6 font-semibold underline underline-offset-4"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Honeypot value={extra} onChange={setExtra} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-semibold">
            Full name
          </label>
          <input
            id="name"
            maxLength={200}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={fieldBase}
            placeholder="Your name"
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="mt-2 text-sm font-medium text-error" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-semibold">
            Email address
          </label>
          <input
            id="email"
            type="email"
            maxLength={254}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={fieldBase}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="mt-2 text-sm font-medium text-error" role="alert">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-2 block font-semibold">
            Phone number
          </label>
          <input
            id="phone"
            maxLength={50}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={fieldBase}
            placeholder="Optional"
          />
        </div>
        <div>
          <label htmlFor="interest" className="mb-2 block font-semibold">
            Area of interest
          </label>
          <select
            id="interest"
            value={form.interest}
            onChange={(e) => update("interest", e.target.value)}
            className={`${fieldBase}`}
          >
            {interests.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-semibold">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          maxLength={5000}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${fieldBase} resize-none`}
          placeholder="Tell us a little about what you are looking for."
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="mt-2 text-sm font-medium text-error" role="alert">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={state === "loading"}
        className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-navy px-9 text-lg font-semibold text-white transition-colors hover:bg-navy-light disabled:opacity-70"
      >
        {state === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending
          </>
        ) : (
          "Send enquiry"
        )}
      </button>

      <p className="text-base text-ink-soft">
        We only use your details to reply to you. See our{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          privacy policy
        </Link>
        .
      </p>

      {submitError && (
        <p className="font-medium text-error" role="alert">
          {submitError} Please try again, or{" "}
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  );
}
