"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { ServicesDropdown } from "./services-dropdown";
import { MobileNavigation } from "./mobile-navigation";
import { primaryNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-navy-900/95 backdrop-blur-md shadow-[0_12px_40px_-24px_rgba(5,10,20,0.9)]"
            : "bg-navy-900"
        )}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <div className={cn("transition-all duration-500", scrolled ? "py-3" : "py-4")}>
            <Logo tone="gold" />
          </div>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {primaryNav.map((link) =>
              link.label === "Services" ? (
                <ServicesDropdown key="services" />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "py-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                    pathname === link.href
                      ? "text-gold-300"
                      : "text-ivory/85 hover:text-gold-300"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
            <WhatsAppButton variant="gold" size="md" withArrow={false} />
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center text-ivory transition-colors hover:text-gold-300 lg:hidden"
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Spacer so content clears the fixed header */}
      <div aria-hidden="true" className="h-[72px]" />
    </>
  );
}
