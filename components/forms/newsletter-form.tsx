"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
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
      <div className="flex items-center gap-3 bg-white p-5">
        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-navy text-gold">
          <Check className="h-4 w-4" strokeWidth={2} />
        </span>
        <p className="font-semibold">{message}</p>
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
          className="min-h-14 flex-1 rounded-full border-2 border-white bg-white px-6 text-base placeholder:text-ink-soft/80 transition-colors focus:border-navy focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-navy px-8 text-lg font-semibold text-white transition-colors hover:bg-navy-light disabled:opacity-70"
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
      <p className="mt-3 text-base">
        You can leave at any time. See our{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          privacy policy
        </Link>
        .
      </p>
      {state === "error" && (
        <p className="mt-3 font-medium text-error" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
