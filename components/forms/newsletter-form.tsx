"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";

type State = "idle" | "loading" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!emailPattern.test(email)) {
      setState("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setState("loading");
    // No email backend is connected yet. Simulate a brief pause, then show a
    // clearly labelled demonstration result rather than pretending to send.
    await new Promise((r) => setTimeout(r, 800));
    setState("success");
    setMessage(
      "Demonstration only. Connect an email service to capture subscribers. Your address was not stored."
    );
    setEmail("");
  }

  if (state === "success") {
    return (
      <div className="flex items-start gap-3 border border-gold/30 bg-navy-850 p-5 text-left">
        <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gold text-navy-900">
          <Check className="h-4 w-4" strokeWidth={2} />
        </span>
        <p className="text-sm leading-relaxed text-ivory/80">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="Your email address"
          className="flex-1 border border-gold/25 bg-navy-850 px-5 py-3.5 text-sm text-ivory placeholder:text-ivory/40 transition-colors focus:border-gold focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex items-center justify-center gap-2 bg-gold px-7 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-navy-900 transition-colors hover:bg-gold-300 disabled:opacity-70"
        >
          {state === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending
            </>
          ) : (
            "Subscribe"
          )}
        </button>
      </div>
      {state === "error" && (
        <p className="mt-3 text-sm text-terracotta" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
