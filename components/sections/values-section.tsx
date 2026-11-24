import { SectionHeading } from "@/components/ui/section-heading";
import { ValueCard } from "@/components/cards/value-card";
import { Reveal } from "@/components/ui/reveal";
import { values } from "@/data/brand";

export function ValuesSection() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-ivory grain sm:py-28">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Stand For"
          title="The values that shape every room we build."
          lead="These are not words on a wall. They are the standard for how women are treated, held and grown inside this community."
          tone="light"
        />
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={(i % 4) * 0.08}>
              <ValueCard value={value} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
