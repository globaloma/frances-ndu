import { cn } from "@/lib/utils";

/** Section title with an optional lead paragraph. */
export function SectionHeading({
  title,
  lead,
  className,
}: {
  title: React.ReactNode;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 className="title-lg">{title}</h2>
      {lead && <p className="mt-5 max-w-2xl text-lg opacity-80">{lead}</p>}
    </div>
  );
}
