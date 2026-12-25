"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { primaryNav, serviceLinks } from "@/data/navigation";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Logo } from "@/components/ui/logo";

/** Full screen menu for phones and tablets. */
export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // The dialog is only for small screens, so close it if the window grows.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && onClose();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}
      aria-label="Menu"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-navy text-white"
    >
      <div className="flex min-h-full flex-col">
        <div className="wrap flex h-20 flex-none items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-mr-2 flex h-12 w-12 items-center justify-center"
          >
            <X className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>

        <nav className="wrap flex-1 py-6" aria-label="Mobile">
          <ul className="space-y-1">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="block py-2 text-4xl font-extrabold tracking-[-0.03em] aria-[current=page]:text-gold"
                >
                  {link.label}
                </Link>
                {link.href === "/services" && (
                  <ul className="pb-3 pt-1">
                    {serviceLinks.map((service) => (
                      <li key={service.href}>
                        <Link href={service.href} className="block py-2.5 text-lg font-medium leading-snug">
                          {service.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="wrap flex-none pb-8">
          <WhatsAppButton size="lg" className="w-full" />
        </div>
      </div>
    </dialog>
  );
}
