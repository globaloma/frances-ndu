import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services, getService } from "@/data/services";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { FAQAccordion } from "@/components/ui/accordion";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.intro,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        lead={service.intro}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle, href: `/services/${service.slug}` },
        ]}
      >
        <WhatsAppButton
          variant="gold"
          size="lg"
          message={`Hello Frances, I am interested in your ${service.title} service and would like to book a consultation.`}
        />
      </PageHero>

      {/* Introduction */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="absolute -right-4 -top-4 hidden h-full w-full border border-gold/40 lg:block" />
            <ImagePlaceholder ratio="landscape" tone="navy" label={service.shortTitle} className="relative" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="The Work" title={service.tagline} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-[1.05rem] leading-relaxed text-charcoal-soft">
                {service.overview}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What you will learn */}
      <section className="bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What You Will Explore"
            title="The ground we cover together."
            lead="Editable focus areas, shaped around you. These are starting points, not a fixed curriculum."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.topics.map((topic, i) => (
              <Reveal key={topic.title} delay={(i % 3) * 0.07}>
                <div className="group h-full border border-navy-900/10 bg-white p-7 transition-all duration-500 hover:border-gold/50 hover:shadow-[var(--shadow-card)]">
                  <span className="flex h-11 w-11 items-center justify-center border border-gold/30 text-gold-600 transition-colors duration-500 group-hover:bg-navy-900 group-hover:text-gold-300">
                    <Icon name={service.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-navy-900">{topic.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-charcoal-soft">
                    {topic.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who this is for + Benefits */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Who This Is For" title="You will feel at home here if" />
            <ul className="mt-9 space-y-5">
              {service.audience.map((item, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <li className="flex items-start gap-4 border-b border-navy-900/10 pb-5">
                    <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-navy-900 text-gold-300">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </span>
                    <span className="text-[1.02rem] text-charcoal">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Benefits and Outcomes" title="What you walk away with" />
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {service.benefits.map((b, i) => (
                <Reveal key={b.title} delay={(i % 2) * 0.08}>
                  <div className="h-full bg-cream p-6">
                    <h3 className="font-serif text-lg text-navy-900">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{b.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-navy-900 py-24 text-ivory grain sm:py-28">
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="How It Works" title="A considered, unhurried process." tone="light" />
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <Reveal key={step.title} delay={(i % 4) * 0.08}>
                <div className="border-t border-gold/25 pt-6">
                  <span className="font-serif text-4xl text-gold/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-ivory">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/65">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related programmes */}
      <section className="bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Related Programmes"
            title="Experiences that pair well with this work."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {service.relatedProgrammes.map((name, i) => (
              <Reveal key={name} delay={(i % 2) * 0.08}>
                <Link
                  href="/programmes"
                  className="group flex items-center justify-between border border-navy-900/10 bg-white p-7 transition-all duration-500 hover:border-gold/50 hover:shadow-[var(--shadow-card)]"
                >
                  <span className="font-serif text-xl text-navy-900">{name}</span>
                  <ArrowRight
                    className="h-5 w-5 text-gold-600 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading eyebrow="Questions" title="Good to know." align="center" />
          <div className="mt-12">
            <FAQAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      <ConsultationCTA
        eyebrow="Begin"
        heading="Ready to start this chapter?"
        text="A private, no pressure conversation is the best first step. We will listen first and help you find the right path forward."
        message={`Hello Frances, I would like to book a consultation about your ${service.title} service.`}
      />
    </>
  );
}
