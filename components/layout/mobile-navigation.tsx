"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { primaryNav, serviceLinks } from "@/data/navigation";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Monogram } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] lg:hidden"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="ml-auto flex h-full w-full max-w-sm flex-col bg-navy-900 grain"
          >
            <div className="flex items-center justify-between border-b border-gold/15 px-6 py-5">
              <Monogram className="h-9 w-auto" tone="gold" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center text-ivory transition-colors hover:text-gold-300"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-8">
              <ul className="flex flex-col">
                {primaryNav.map((link) => {
                  if (link.label === "Services") {
                    return (
                      <li key="services" className="border-b border-gold/10">
                        <button
                          type="button"
                          onClick={() => setServicesOpen((v) => !v)}
                          aria-expanded={servicesOpen}
                          className="flex w-full items-center justify-between py-4 font-serif text-2xl text-ivory"
                        >
                          Services
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 text-gold-300 transition-transform duration-300",
                              servicesOpen && "rotate-180"
                            )}
                            strokeWidth={1.5}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {servicesOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <li>
                                <Link
                                  href="/services"
                                  className="block py-2.5 text-sm uppercase tracking-[0.16em] text-gold-300"
                                >
                                  All Services
                                </Link>
                              </li>
                              {serviceLinks.map((s) => (
                                <li key={s.href}>
                                  <Link
                                    href={s.href}
                                    className="block py-2.5 text-[0.95rem] text-ivory/75 transition-colors hover:text-gold-300"
                                  >
                                    {s.label}
                                  </Link>
                                </li>
                              ))}
                              <li className="pb-3" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href} className="border-b border-gold/10">
                      <Link
                        href={link.href}
                        className={cn(
                          "block py-4 font-serif text-2xl transition-colors",
                          isActive ? "text-gold-300" : "text-ivory hover:text-gold-300"
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-gold/15 px-6 py-6">
              <WhatsAppButton variant="gold" size="lg" className="w-full" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
