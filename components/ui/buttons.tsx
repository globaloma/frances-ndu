import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "gold" | "ink" | "white" | "outline" | "outlineLight";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center rounded-full text-center font-semibold leading-tight transition-colors duration-200";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-6 py-2.5 text-base",
  lg: "min-h-14 px-8 py-3.5 text-lg",
};

const variants: Record<Variant, string> = {
  gold: "bg-gold text-navy hover:bg-gold-light",
  ink: "bg-ink text-white hover:bg-navy-light",
  white: "bg-white text-ink hover:bg-mist",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  outlineLight: "border-2 border-white text-white hover:bg-white hover:text-ink",
};

export type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  ariaLabel?: string;
};

export function Button({
  children,
  href,
  variant = "gold",
  size = "md",
  className,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], className);
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

/** Underlined inline link. */
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-semibold underline decoration-2 underline-offset-[6px] transition-colors hover:text-gold-dark"
    >
      {children}
    </Link>
  );
}
