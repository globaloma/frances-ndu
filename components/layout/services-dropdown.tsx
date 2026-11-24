"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { serviceLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Services navigation item with an accessible hover and click dropdown. */
export function ServicesDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const active = pathname.startsWith("/services");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "flex items-center gap-1.5 py-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
          active ? "text-gold-300" : "text-ivory/85 hover:text-gold-300"
        )}
      >
        Services
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-300",
            open && "rotate-180"
          )}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-4"
          >
            <div className="overflow-hidden border border-gold/20 bg-navy-850 shadow-[0_30px_60px_-30px_rgba(5,10,20,0.9)]">
              <div className="border-b border-gold/15 px-5 py-3">
                <span className="eyebrow text-gold-300">Our Services</span>
              </div>
              <ul className="py-2">
                {serviceLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "group flex items-center justify-between px-5 py-3 text-sm transition-colors duration-200",
                          isActive
                            ? "text-gold-300"
                            : "text-ivory/80 hover:bg-navy-800 hover:text-gold-300"
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="h-px w-5 bg-gold/0 transition-all duration-300 group-hover:bg-gold" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/services"
                className="block border-t border-gold/15 px-5 py-3 text-[0.68rem] uppercase tracking-[0.2em] text-gold-300 transition-colors hover:bg-navy-800"
              >
                View all services
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
