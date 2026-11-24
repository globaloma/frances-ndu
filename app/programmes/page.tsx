import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { ProgrammeCard } from "@/components/cards/programme-card";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { programmes, pastHighlights } from "@/data/programmes";
import { pillars } from "@/data/pillars";
import { tiers } from "@/data/brand";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Programmes and Events",
  description:
    "Curated wellness, lifestyle and networking experiences that bring women together across five pillars of growth.",
};

export default function ProgrammesPage() {
  const featured = programmes.find((p) => p.featured) ?? programmes[0];
  const upcoming = programmes.filter((p) => !p.featured);

  return (
    <>
      <PageHero
        eyebrow="Programmes and Events"
        title="Experiences that bring women together."
        lead="From quiet wellness mornings to intimate networking evenings and curated getaways, every gathering is designed with intention."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Programmes", href: "/programmes" },
        ]}
      />

      {/* Five pillars */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="The Five Pillars"
            title="A complete lifestyle, thoughtfully curated."
            lead="Everything we create lives within five pillars, woven together into one considered experience."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.number} delay={(i % 3) * 0.07}>
                <div className="group flex h-full flex-col border border-navy-900/10 bg-cream p-8 transition-all duration-500 hover:border-gold/50 hover:shadow-[var(--shadow-card)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center border border-gold/30 text-gold-600 transition-colors duration-500 group-hover:bg-navy-900 group-hover:text-gold-300">
                      <Icon name={pillar.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-serif text-4xl text-navy-900/10">{pillar.number}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-navy-900">{pillar.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-charcoal-soft">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured programme */}
      <section className="bg-navy-900 py-24 text-ivory grain sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImagePlaceholder ratio="landscape" tone="navy" label={featured.category} />
            </Reveal>
            <div>
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="bg-gold px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-navy-900">
                    Featured
                  </span>
                  <span className="eyebrow text-gold-300">{featured.category}</span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-6 font-serif text-[2.2rem] font-medium leading-[1.1] sm:text-5xl">
                  {featured.title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 text-[1.05rem] leading-relaxed text-ivory/75">
                  {featured.description}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 text-sm text-ivory/60">
                  <span>{featured.date}</span>
                  <span>{featured.location}</span>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-9">
                  <WhatsAppButton
                    variant="gold"
                    message={`Hello Frances, I would like to learn more about ${featured.title}.`}
                    label="Enquire to Attend"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="On the Horizon"
            title="Upcoming experiences."
            lead="Dates and locations are confirmed closer to each gathering. Enquire to be among the first to know."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((programme, i) => (
              <Reveal key={programme.slug} delay={(i % 3) * 0.08}>
                <ProgrammeCard programme={programme} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Past highlights */}
      <section className="bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Looking Back" title="Moments from past gatherings." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pastHighlights.map((item, i) => (
              <Reveal key={i} delay={(i % 4) * 0.07}>
                <figure className="group">
                  <div className="overflow-hidden">
                    <ImagePlaceholder
                      ratio="square"
                      tone={i % 2 === 0 ? "navy" : "gold"}
                      className="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <span className="eyebrow text-gold-600">{item.caption}</span>
                    <p className="mt-2 font-serif text-lg text-navy-900">{item.title}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-10 text-center text-sm italic text-charcoal-soft/70">
              A full gallery of past experiences will be added here.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Community and membership */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="The Community"
            title="A tiered circle, built on trust."
            lead="Membership deepens as you go, from foundational community access to the ultra exclusive, invitation only Elite Circle."
            align="center"
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {tiers.map((tier, i) => (
              <Reveal key={tier.name} delay={(i % 3) * 0.1}>
                <div
                  className={cn(
                    "flex h-full flex-col p-9 transition-all duration-500",
                    tier.highlighted
                      ? "border border-gold/40 bg-navy-900 text-ivory grain shadow-[var(--shadow-soft)]"
                      : "border border-navy-900/12 bg-cream"
                  )}
                >
                  <span className={cn("eyebrow", tier.highlighted ? "text-gold-300" : "text-gold-600")}>
                    {tier.level}
                  </span>
                  <h3
                    className={cn(
                      "mt-4 font-serif text-3xl",
                      tier.highlighted ? "text-ivory" : "text-navy-900"
                    )}
                  >
                    {tier.name}
                  </h3>
                  <span
                    className={cn(
                      "mt-2 text-xs uppercase tracking-[0.2em]",
                      tier.highlighted ? "text-ivory/50" : "text-charcoal-soft/70"
                    )}
                  >
                    {tier.access}
                  </span>
                  <p
                    className={cn(
                      "mt-6 flex-1 text-[0.98rem] leading-relaxed",
                      tier.highlighted ? "text-ivory/75" : "text-charcoal-soft"
                    )}
                  >
                    {tier.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-10 text-center text-sm italic text-charcoal-soft/70">
              Membership details and pricing will be shared privately with interested women.
            </p>
          </Reveal>
        </div>
      </section>

      <ConsultationCTA
        eyebrow="Join Us"
        heading="Find your place in the circle."
        text="Spaces are intentional and limited. Start a conversation to learn about upcoming programmes and how to become a member."
        message="Hello Frances, I am interested in your programmes and community, and would like to learn more about membership."
      />
    </>
  );
}
