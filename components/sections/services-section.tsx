import Link from "next/link";
import { servicePhotos } from "@/data/images";
import { services } from "@/data/services";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/** One tall photo and two wide ones, each linking to a service. */
export function ServicesSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading title="How we can help you grow" />
          <p className="flex-none pb-1 text-lg">
            <TextLink href="/services">See all services</TextLink>
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-2">
          {services.map((service, i) => (
            <Reveal key={service.slug} className={cn(i === 0 && "lg:row-span-2")}>
              <Link
                href={`/services/${service.slug}`}
                className={cn(
                  "group relative flex h-full min-h-96 items-end overflow-hidden text-white lg:min-h-80",
                  i === services.length - 1 && "petal"
                )}
              >
                <Photo
                  photo={servicePhotos[service.slug].main}
                  sizes="(min-width: 1024px) 40rem, 100vw"
                  className="!absolute inset-0"
                  imageClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 via-35% to-transparent to-75%" />
                <span className="relative block max-w-lg p-6 sm:p-8">
                  <span className="block text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl">
                    {service.title}
                  </span>
                  <span className="mt-2 block">{service.tagline}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
