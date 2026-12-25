import type { Metadata } from "next";
import { photos, servicePhotos } from "@/data/images";
import { services } from "@/data/services";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { Button } from "@/components/ui/buttons";
import { PageHero } from "@/components/ui/page-hero";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore soft skills training, personal development, financial empowerment and women's wellness at Frances Ndu Consults.",
};

const tones = ["bg-white", "bg-mist", "bg-white"];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Support for your personal, professional and financial growth"
        lead="Personal development, financial empowerment and wellness for women, and soft skills training for individuals and organisations."
        photo={photos.gathering}
      />

      {services.map((service, i) => (
        <section key={service.slug} className={cn("py-16 sm:py-24", tones[i % tones.length])}>
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Photo
              photo={servicePhotos[service.slug].main}
              sizes="(min-width: 1024px) 38rem, 100vw"
              className={cn("aspect-[4/3] lg:aspect-square", i % 2 === 1 ? "lg:order-2" : "petal")}
            />
            <Reveal>
              <h2 className="title-lg">{service.title}</h2>
              <p className="mt-5 text-lg text-ink-soft">{service.intro}</p>
              <ul className="mt-7 grid gap-x-8 gap-y-2 font-semibold sm:grid-cols-2">
                {service.topics.map((topic) => (
                  <li key={topic.title}>{topic.title}</li>
                ))}
              </ul>
              <Button href={`/services/${service.slug}`} size="lg" className="mt-9">
                About {service.shortTitle.toLowerCase()}
              </Button>
            </Reveal>
          </div>
        </section>
      ))}

      <ConsultationCTA />
    </>
  );
}
