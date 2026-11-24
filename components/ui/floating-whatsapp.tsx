"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/** A subtle floating WhatsApp button, fades in once the page has scrolled. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`group fixed bottom-6 right-6 z-40 flex items-center gap-3 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <span className="pointer-events-none hidden rounded-full bg-navy-900 px-4 py-2 text-[0.68rem] uppercase tracking-[0.18em] text-ivory opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Book a Consultation
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-gold-300 shadow-[0_18px_40px_-16px_rgba(13,26,46,0.7)] ring-1 ring-gold/40 transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-0 rounded-full ring-1 ring-gold/30 motion-safe:animate-ping" />
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7C17.17 3.03 14.68 2 12.04 2Zm0 1.8c2.16 0 4.18.84 5.71 2.37a8.03 8.03 0 0 1 2.37 5.72c0 4.46-3.63 8.09-8.09 8.09a8.1 8.1 0 0 1-4.12-1.13l-.3-.17-3.15.82.84-3.07-.19-.31a8.06 8.06 0 0 1-1.24-4.3c0-4.46 3.63-8.09 8.09-8.09Zm-3.2 3.72c-.15 0-.4.06-.6.28-.21.22-.8.78-.8 1.9 0 1.12.82 2.21.93 2.36.11.15 1.6 2.45 3.9 3.43.55.24.97.38 1.3.48.55.17 1.05.15 1.44.09.44-.07 1.35-.55 1.54-1.08.19-.53.19-.99.13-1.08-.06-.1-.21-.15-.44-.27-.23-.11-1.35-.67-1.56-.74-.21-.08-.36-.11-.51.11-.15.22-.58.73-.71.88-.13.15-.26.17-.49.06-.23-.11-.96-.35-1.83-1.13-.68-.6-1.13-1.35-1.27-1.57-.13-.22-.01-.34.1-.45.1-.1.23-.26.34-.39.11-.13.15-.22.23-.37.08-.15.04-.28-.02-.39-.06-.11-.5-1.23-.69-1.68-.18-.44-.37-.38-.5-.39-.13-.01-.28-.01-.43-.01Z" />
        </svg>
      </span>
    </a>
  );
}
