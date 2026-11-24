import type { Value } from "@/data/brand";
import { Icon } from "@/components/ui/icon";

export function ValueCard({ value }: { value: Value }) {
  return (
    <div className="group flex h-full flex-col border-t border-gold/20 pt-7 transition-colors duration-500">
      <span className="flex h-12 w-12 items-center justify-center text-gold-300 transition-transform duration-500 group-hover:-translate-y-1">
        <Icon name={value.icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-5 font-serif text-2xl text-ivory">{value.title}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/65">
        {value.description}
      </p>
    </div>
  );
}
