"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/services";
import { cn } from "@/lib/utils";

/** Accessible FAQ accordion with smooth open and close. */
export function FAQAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <div className="divide-y divide-navy-900/12 border-y border-navy-900/12">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={cn(
                    "font-serif text-xl transition-colors duration-300 sm:text-2xl",
                    isOpen ? "text-navy-900" : "text-navy-900/80"
                  )}
                >
                  {item.question}
                </span>
                <span
                  className={cn(
                    "flex h-9 w-9 flex-none items-center justify-center rounded-full border transition-all duration-300",
                    isOpen
                      ? "rotate-45 border-gold bg-gold text-navy-900"
                      : "border-navy-900/20 text-navy-900"
                  )}
                >
                  <Plus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 text-[1.02rem] leading-relaxed text-charcoal-soft">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
