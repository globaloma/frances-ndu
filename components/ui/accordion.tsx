import { Plus } from "lucide-react";
import type { Faq } from "@/data/services";

/** Questions that open and close. Works without JavaScript. */
export function FAQAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y-2 divide-ink/10">
      {items.map((item, i) => (
        <details key={item.question} open={i === 0} className="group py-2">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
            <h3 className="title-md">{item.question}</h3>
            <Plus
              className="h-7 w-7 flex-none text-gold-dark transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-2xl pb-5 text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
