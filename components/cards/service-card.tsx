import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { Icon } from "@/components/ui/icon";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col justify-between overflow-hidden border border-navy-900/10 bg-cream p-8 transition-all duration-500 hover:border-gold/50 hover:shadow-[var(--shadow-card)]"
    >
      <span className="absolute right-6 top-6 font-serif text-5xl text-navy-900/5 transition-colors duration-500 group-hover:text-gold/20">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <span className="flex h-14 w-14 items-center justify-center border border-gold/30 text-gold-600 transition-all duration-500 group-hover:bg-navy-900 group-hover:text-gold-300">
          <Icon name={service.icon} className="h-6 w-6" />
        </span>
        <h3 className="mt-7 font-serif text-2xl text-navy-900">{service.title}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-charcoal-soft">
          {service.tagline}
        </p>
      </div>

      <div className="mt-8 flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-navy-900">
        <span className="relative">
          Explore Service
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
        </span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.6}
        />
      </div>
    </Link>
  );
}
