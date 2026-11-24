import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config";

/**
 * The FN monogram, drawn as an elegant gold mark inside a double arch frame.
 * `tone` controls whether letters read gold (on dark) or navy (on light).
 */
export function Monogram({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "navy";
}) {
  const stroke = tone === "gold" ? "url(#fn-gold)" : "#0d1a2e";
  const letter = tone === "gold" ? "url(#fn-gold)" : "#0d1a2e";
  return (
    <svg
      viewBox="0 0 80 96"
      className={className}
      role="img"
      aria-label={`${siteConfig.shortName} monogram`}
    >
      <defs>
        <linearGradient id="fn-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2c998" />
          <stop offset="0.5" stopColor="#c6a77d" />
          <stop offset="1" stopColor="#a6854f" />
        </linearGradient>
      </defs>
      {/* Outer arch frame */}
      <path
        d="M10 40 A30 30 0 0 1 70 40 V86 H10 Z"
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
      />
      {/* Inner arch rule */}
      <path
        d="M16 41 A24 24 0 0 1 64 41 V80 H16 Z"
        fill="none"
        stroke={stroke}
        strokeWidth="0.8"
        opacity="0.6"
      />
      {/* FN letters */}
      <text
        x="40"
        y="60"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, 'Times New Roman', serif"
        fontSize="34"
        fontWeight="600"
        letterSpacing="1"
        fill={letter}
      >
        FN
      </text>
      {/* Small fleuron */}
      <circle cx="40" cy="73" r="1.4" fill={letter} />
    </svg>
  );
}

/**
 * Full lockup: monogram plus wordmark. Used in the header and footer.
 */
export function Logo({
  className,
  tone = "gold",
  showTagline = false,
}: {
  className?: string;
  tone?: "gold" | "navy";
  showTagline?: boolean;
}) {
  const textColor = tone === "gold" ? "text-gold-300" : "text-navy-900";
  const subColor = tone === "gold" ? "text-gold/70" : "text-charcoal-soft";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, home`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <Monogram
        className="h-10 w-auto transition-transform duration-500 group-hover:-translate-y-0.5"
        tone={tone}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "wordmark text-[0.95rem] uppercase sm:text-base",
            textColor
          )}
        >
          Frances Ndu
        </span>
        <span
          className={cn(
            "mt-1 text-[0.58rem] uppercase tracking-[0.42em]",
            subColor
          )}
        >
          Consults
        </span>
        {showTagline && (
          <span className={cn("mt-2 max-w-[18rem] text-xs", subColor)}>
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
