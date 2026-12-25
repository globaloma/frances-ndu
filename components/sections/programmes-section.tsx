import { ProgrammeCard } from "@/components/cards/programme-card";
import { Button } from "@/components/ui/buttons";
import { SectionHeading } from "@/components/ui/section-heading";
import { programmes } from "@/data/programmes";

/** Shown on the homepage only when there are programmes in data/programmes.ts. */
export function ProgrammesSection() {
  if (programmes.length === 0) return null;

  return (
    <section className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading title="Programmes, workshops and gatherings" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programmes.slice(0, 3).map((programme) => (
            <ProgrammeCard key={programme.slug} programme={programme} />
          ))}
        </div>
        <Button href="/programmes" variant="outline" size="lg" className="mt-10">
          View all programmes
        </Button>
      </div>
    </section>
  );
}
