"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { postForm } from "@/lib/post-form";
import { emailPattern } from "@/lib/validation";
import { Honeypot } from "./honeypot";

type State = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [extra, setExtra] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!emailPattern.test(email.trim())) {
      setState("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setState("loading");
    const error = await postForm("/api/newsletter", { email, extra });
    if (error) {
      setState("error");
      setMessage(`${error} Please try again.`);
      return;
    }
    setState("success");
    setMessage("Thank you for subscribing.");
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
      <Honeypot value={extra} onChange={setExtra} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          maxLength={254}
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
