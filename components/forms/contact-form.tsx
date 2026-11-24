"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { serviceLinks } from "@/data/navigation";

type State = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const interests = [
  ...serviceLinks.map((s) => s.label),
  "Programmes and Events",
  "Other Enquiries",
];

const fieldBase =
  "w-full border border-navy-900/20 bg-white px-4 py-3 text-sm text-charcoal transition-colors placeholder:text-charcoal-soft/50 focus:border-gold focus:outline-none";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Errors>({});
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
    else if (!emailPattern.test(form.email)) next.email = "That email does not look right.";
    if (!form.message.trim()) next.message = "Please add a short message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) {
      setState("error");
      return;
    }
    setState("loading");
    // No backend is connected yet. Simulate a request and then show an honest
    // demonstration result. Nothing is actually sent or stored.
    await new Promise((r) => setTimeout(r, 1000));
    setState("success");
  }

  if (state === "success") {
    return (
      <div className="border border-gold/40 bg-cream p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-gold-300">
          <Check className="h-7 w-7" strokeWidth={1.8} />
        </span>
        <h3 className="mt-6 font-serif text-2xl text-navy-900">Your details are ready to send</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal-soft">
          This form is a working demonstration. No email service is connected yet,
          so your message was not delivered or stored. Once a backend is added, this
          is exactly where a real enquiry would be sent. For now, the quickest way to
          reach Frances is on WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ name: "", email: "", phone: "", interest: interests[0], message: "" });
            setState("idle");
          }}
          className="mt-6 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-navy-900 underline decoration-gold underline-offset-4"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-[0.72rem] font-medium uppercase tracking-[0.14em] text-navy-900">
            Full Name
          </label>
          <input
            id="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={fieldBase}
            placeholder="Your name"
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="mt-2 text-xs text-terracotta" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-[0.72rem] font-medium uppercase tracking-[0.14em] text-navy-900">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={fieldBase}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="mt-2 text-xs text-terracotta" role="alert">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-2 block text-[0.72rem] font-medium uppercase tracking-[0.14em] text-navy-900">
            Phone Number
          </label>
          <input
            id="phone"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={fieldBase}
            placeholder="Optional"
          />
        </div>
        <div>
          <label htmlFor="interest" className="mb-2 block text-[0.72rem] font-medium uppercase tracking-[0.14em] text-navy-900">
            Area of Interest
          </label>
          <select
            id="interest"
            value={form.interest}
            onChange={(e) => update("interest", e.target.value)}
            className={`${fieldBase} appearance-none bg-white`}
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
        <label htmlFor="message" className="mb-2 block text-[0.72rem] font-medium uppercase tracking-[0.14em] text-navy-900">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${fieldBase} resize-none`}
          placeholder="Tell us a little about what you are looking for."
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="mt-2 text-xs text-terracotta" role="alert">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={state === "loading"}
        className="inline-flex items-center justify-center gap-2.5 bg-navy-900 px-9 py-4 text-[0.76rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-navy-800 disabled:opacity-70"
      >
        {state === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending
          </>
        ) : (
          "Send Enquiry"
        )}
      </button>

      <p className="text-xs leading-relaxed text-charcoal-soft/70">
        This form is a demonstration. No email service is connected yet, so nothing
        is sent or stored when you submit.
      </p>
    </form>
  );
}
