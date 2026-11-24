import { CalendarDays, MapPin } from "lucide-react";
import type { Programme } from "@/data/programmes";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { cn } from "@/lib/utils";

const statusStyles: Record<Programme["status"], string> = {
  Featured: "bg-gold text-navy-900",
  Upcoming: "bg-navy-900 text-gold-300",
  "By invitation": "border border-gold/40 text-gold-600",
  Past: "border border-navy-900/20 text-charcoal-soft",
};

export function ProgrammeCard({ programme }: { programme: Programme }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-navy-900/10 bg-cream transition-all duration-500 hover:shadow-[var(--shadow-card)]">
      <div className="relative overflow-hidden">
        <ImagePlaceholder
          ratio="landscape"
          tone="navy"
          label={programme.category}
          className="transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span
          className={cn(
            "absolute left-4 top-4 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.18em]",
            statusStyles[programme.status]
          )}
        >
          {programme.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <span className="eyebrow text-gold-600">{programme.category}</span>
        <h3 className="mt-3 font-serif text-2xl text-navy-900">{programme.title}</h3>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-charcoal-soft">
          {programme.description}
        </p>
        <div className="mt-6 space-y-2 border-t border-navy-900/10 pt-5 text-sm text-charcoal-soft">
          <div className="flex items-center gap-2.5">
            <CalendarDays className="h-4 w-4 flex-none text-gold-600" strokeWidth={1.5} />
            <span>{programme.date}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 flex-none text-gold-600" strokeWidth={1.5} />
            <span>{programme.location}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
