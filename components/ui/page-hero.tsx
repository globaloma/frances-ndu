import Link from "next/link";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

/** Shared hero for internal pages. Navy band that pairs with the gold header. */
export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb,
  align = "left",
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  breadcrumb?: { label: string; href: string }[];
  align?: "left" | "center";
  children?: React.ReactNode;
}) {
  const isCenter = align === "center";
  return (
    <section className="relative overflow-hidden bg-navy-900 text-ivory grain">
      <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div
        className={cn(
          "mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20",
          isCenter && "flex flex-col items-center text-center"
        )}
      >
        {breadcrumb && (
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className={cn(
                "mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ivory/50",
                isCenter && "justify-center"
              )}
            >
              {breadcrumb.map((c, i) => (
                <span key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span className="text-gold/40">/</span>}
                  <Link href={c.href} className="transition-colors hover:text-gold-300">
                    {c.label}
                  </Link>
                </span>
              ))}
            </nav>
          </Reveal>
        )}
        <Reveal>
          <div className={cn("flex items-center gap-3", isCenter && "justify-center")}>
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow text-gold-300">{eyebrow}</span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h1
            className={cn(
              "mt-6 font-serif text-[2.6rem] font-medium leading-[1.04] sm:text-6xl lg:text-[4rem] balance",
              isCenter ? "max-w-4xl" : "max-w-4xl"
            )}
          >
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.1}>
            <p
              className={cn(
                "mt-7 max-w-2xl text-lg leading-relaxed text-ivory/70",
                isCenter && "mx-auto"
              )}
            >
              {lead}
            </p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.15}>
            <div className={cn("mt-9", isCenter && "flex justify-center")}>{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
