"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { servicePhotos } from "@/data/images";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

/**
 * Services in the desktop menu. The word itself always goes to the services
 * page. The panel opens on hover with a mouse, or with the arrow button.
 */
export function ServicesDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function onPointer(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => setOpen(false), 200);
      }}
    >
      <div className={cn("flex items-center", pathname.startsWith("/services") && "text-gold")}>
        <Link
          href="/services"
          onClick={() => setOpen(false)}
          className="py-2 font-medium transition-colors hover:text-gold"
        >
          Services
        </Link>
        <button
          type="button"
          onClick={(e) => {
            // With a mouse, hovering has already opened the panel, so a click
            // must not close it again. Keyboard and touch still toggle it.
            const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
            setOpen((v) => (mouse ? true : !v));
          }}
          aria-label="Show services"
          aria-expanded={open}
          className="flex h-11 w-8 items-center justify-center"
        >
          <ChevronDown
            className={cn("h-5 w-5 transition-transform duration-200", open && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      </div>

      {open && (
        <div className="absolute left-1/2 top-full w-[46rem] -translate-x-1/2 pt-4">
          <ul className="grid grid-cols-3 gap-2 bg-white text-ink p-3 pb-5 shadow-2xl shadow-ink/25">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  onClick={() => setOpen(false)}
                  className="block p-2 transition-colors hover:text-gold-dark"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-stone">
                    <Image
                      src={servicePhotos[service.slug].main.src}
                      alt=""
                      fill
                      sizes="230px"
                      style={{ objectPosition: servicePhotos[service.slug].main.position }}
                      className="object-cover"
                    />
                  </span>
                  <span className="mt-3 block font-bold leading-snug">{service.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
