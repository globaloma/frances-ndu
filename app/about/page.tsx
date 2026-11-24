import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { mission, vision, differentiators } from "@/data/brand";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Frances Ndu and the philosophy behind a private wellness and lifestyle ecosystem built for the high-value woman.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A sanctuary where relaxation meets influence."
        lead="Frances Ndu is a private wellness and lifestyle ecosystem for ambitious women. This is the thinking, and the heart, behind it."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      {/* Meet Frances */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative">
            <div className="absolute -bottom-5 -right-5 hidden h-full w-full border border-gold/40 lg:block" />
            <ImagePlaceholder ratio="portrait" tone="navy" label="Frances Ndu" className="relative shadow-[var(--shadow-soft)]" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Meet Frances" title="The woman building the room she once needed." />
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-charcoal-soft">
                <p>
                  Frances Ndu is driven by a belief that women should never have to
                  choose between ambition and wellbeing, or between success and genuine
                  connection. She created this ecosystem for the woman who is capable,
                  accomplished and quietly tired of surface level rooms.
                </p>
                <p>
                  Her approach blends wellness, lifestyle, leadership and community into
                  one considered whole, so that growth feels nourishing rather than
                  draining, and achievement comes with people who truly celebrate it.
                </p>
                <p className="text-sm italic text-charcoal-soft/70">
                  Full biography, professional background and credentials to be added.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Her philosophy */}
      <section className="relative overflow-hidden bg-navy-900 py-24 text-ivory grain sm:py-28">
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow text-gold-300">Her Philosophy</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <Reveal delay={0.05}>
            <p className="mx-auto mt-8 font-serif text-[1.7rem] font-medium leading-[1.3] sm:text-[2.2rem] sm:leading-[1.3] balance">
              Depth over surface. Always. Real growth happens in rooms where women feel
              safe enough to be honest, and supported enough to rise.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-ivory/70">
              She believes in curated experiences over random events, in confidentiality
              as a foundation rather than a feature, and in a sisterhood where
              collaboration quietly replaces competition.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col border border-navy-900/10 bg-white p-10">
                <span className="eyebrow text-gold-600">Our Mission</span>
                <p className="mt-6 font-serif text-[1.5rem] leading-[1.35] text-navy-900">
                  {mission}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col border border-gold/30 bg-navy-900 p-10 text-ivory grain">
                <span className="eyebrow text-gold-300">Our Vision</span>
                <p className="mt-6 font-serif text-[1.5rem] leading-[1.35]">{vision}</p>
              </div>
            </Reveal>
          </div>

          {/* Differentiators */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={(i % 4) * 0.08}>
                <div className="h-full border-t border-gold/30 bg-white p-7">
                  <h3 className="font-serif text-xl text-navy-900">{d.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">{d.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of expertise */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Areas of Expertise"
            title="Where Frances focuses her work."
            align="center"
          />
          <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 0.07}>
                <div className="flex h-full items-start gap-4 border border-navy-900/10 bg-cream p-6">
                  <span className="flex h-11 w-11 flex-none items-center justify-center border border-gold/30 text-gold-600">
                    <Icon name={service.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-navy-900">{service.shortTitle}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">{service.eyebrow}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTA
        heading="Come and see the room for yourself."
        text="If any of this resonates, the next step is simple. Start a private conversation with Frances and her team."
      />
    </>
  );
}
