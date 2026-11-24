import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/cards/service-card";
import { Button } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="relative bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="How We Help"
            title={
              <>
                Guidance for every part
                <br className="hidden sm:block" /> of your growth.
              </>
            }
          />
          <Reveal delay={0.1} className="hidden lg:block">
            <Button href="/services" variant="outline" withArrow>
              All Services
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <ServiceCard service={service} index={i} />
            </Reveal>
          ))}
          {/* fifth card balanced by a brand panel */}
          <Reveal delay={0.16} className="sm:col-span-2 lg:col-span-1">
            <div className="flex h-full flex-col justify-between bg-navy-900 p-8 text-ivory grain">
              <div>
                <h3 className="font-serif text-2xl text-ivory">Not sure where to begin?</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/70">
                  Start with a private conversation. We will help you find the right
                  starting point for where you are right now.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/contact" variant="outlineLight" withArrow>
                  Talk to Us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 lg:hidden">
          <Button href="/services" variant="outline" withArrow className="w-full">
            All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
