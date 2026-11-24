import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "gold" | "outline" | "outlineLight" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 font-medium uppercase tracking-[0.16em] transition-all duration-300 ease-out disabled:cursor-not-allowed disabled:opacity-60";

const sizes: Record<Size, string> = {
  md: "px-7 py-3.5 text-[0.72rem]",
  lg: "px-9 py-4 text-[0.78rem]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-navy-900 text-ivory hover:bg-navy-800 shadow-[0_14px_40px_-20px_rgba(13,26,46,0.6)]",
  gold: "bg-gold text-navy-900 hover:bg-gold-300",
  outline:
    "border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-ivory",
  outlineLight:
    "border border-gold/40 text-gold-300 hover:border-gold hover:bg-gold hover:text-navy-900",
  ghost: "text-navy-900 hover:text-gold-600",
};

export type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  withArrow = false,
  type = "button",
  onClick,
  disabled,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], className);
  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:");
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          aria-label={ariaLabel}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}

/** A refined inline text link with an animated gold underline. */
export function TextLink({
  href,
  children,
  className,
  tone = "navy",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "navy" | "gold";
}) {
  const color = tone === "gold" ? "text-gold-300" : "text-navy-900";
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.18em]",
        color,
        className
      )}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover/link:scale-x-100" />
      </span>
      <ArrowRight
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </Link>
  );
}
