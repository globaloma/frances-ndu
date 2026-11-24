import { SectionHeading } from "@/components/ui/section-heading";
import { ProgrammeCard } from "@/components/cards/programme-card";
import { Button } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";
import { programmes } from "@/data/programmes";

export function ProgrammesSection() {
  const featured = programmes.slice(0, 3);
  return (
    <section className="relative bg-ivory py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Gather"
            title={
              <>
                Programmes, workshops
                <br className="hidden sm:block" /> and gatherings.
              </>
            }
            lead="Curated experiences that bring women together to recharge, connect and grow."
          />
          <Reveal delay={0.1} className="hidden lg:block">
            <Button href="/programmes" variant="outline" withArrow>
              View All Programmes
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((programme, i) => (
            <Reveal key={programme.slug} delay={(i % 3) * 0.08}>
              <ProgrammeCard programme={programme} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 lg:hidden">
          <Button href="/programmes" variant="outline" withArrow className="w-full">
            View All Programmes
          </Button>
        </div>
      </div>
    </section>
  );
}
