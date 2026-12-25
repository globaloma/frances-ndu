import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { photos, servicePhotos } from "@/data/images";
import { services, getService } from "@/data/services";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { FAQAccordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { serviceGraph } from "@/lib/structured-data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return { title: service.title, description: service.tagline };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const { main, second } = servicePhotos[service.slug];
  const enquiryMessage = `Hello Frances, I am interested in your ${service.title} service. Please share more details and the available options.`;

  return (
    <>
      <JsonLd data={serviceGraph(service)} />
      <PageHero title={service.title} lead={service.intro} photo={main} tone="navy">
        <WhatsAppButton
         
          size="lg"
          label="Ask about this service"
          message={enquiryMessage}
        />
      </PageHero>

      <section className="py-20 sm:py-28">
        <Reveal className="wrap grid gap-8 lg:grid-cols-2 lg:gap-20">
          <h2 className="title-lg">{service.tagline}</h2>
          <p className="text-lg text-ink-soft lg:pt-2">{service.overview}</p>
        </Reveal>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="wrap">
          <SectionHeading title="What this service covers" />
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {service.topics.map((topic) => (
              <Reveal key={topic.title}>
                <dt className="title-md">{topic.title}</dt>
                <dd className="mt-2">{topic.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <Photo
          photo={second}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="min-h-80 lg:min-h-[40rem]"
        />
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-16">
          <h2 className="title-lg">Who it is for</h2>
          <ul className="mt-8 space-y-5 text-xl font-semibold leading-snug">
            {service.audience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy py-20 text-white sm:py-28">
        <div className="wrap">
          <SectionHeading title="How it can help you" />
          <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {service.benefits.map((benefit) => (
              <Reveal key={benefit.title}>
                <dt className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
                  {benefit.title}
                </dt>
                <dd className="mt-2 max-w-lg text-lg">{benefit.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHeading title="How to get started" />
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {service.process.map((step, index) => (
              <li key={step.title}>
                <span
                  aria-hidden="true"
                  className="block text-7xl font-black leading-none tracking-[-0.05em] text-gold-dark"
                >
                  {index + 1}
                </span>
                <h3 className="title-md mt-4">{step.title}</h3>
                <p className="mt-2 text-ink-soft">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="bg-mist-light py-20 sm:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <SectionHeading title="Common questions" />
            <FAQAccordion items={service.faqs} />
          </div>
        </section>
      )}

      <ConsultationCTA
        heading="Would you like to know more?"
        text="Send us a message to learn more about this service and talk through your options."
        message={enquiryMessage}
        photo={photos.conversation}
      />
    </>
  );
}
