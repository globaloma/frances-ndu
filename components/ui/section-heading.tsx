import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

/**
 * Consistent section heading: eyebrow, serif title and optional lead paragraph.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  const isCenter = align === "center";
  const titleColor = tone === "light" ? "text-ivory" : "text-navy-900";
  const eyebrowColor = tone === "light" ? "text-gold-300" : "text-gold-600";
  const leadColor = tone === "light" ? "text-ivory/70" : "text-charcoal-soft";

  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        isCenter && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "flex items-center gap-3",
            isCenter && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-gold" />
          <span className={cn("eyebrow", eyebrowColor)}>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          "font-serif text-[2rem] font-medium leading-[1.08] sm:text-[2.6rem] lg:text-[3rem] balance",
          titleColor,
          isCenter && "mx-auto max-w-3xl"
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "max-w-2xl text-[1.02rem] leading-relaxed",
            leadColor,
            isCenter && "mx-auto"
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
