import { cn } from "@/lib/utils";

/** Gentle rise as a block scrolls into view. The content is never hidden. */
export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
