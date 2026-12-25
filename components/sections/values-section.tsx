import { photos } from "@/data/images";
import { values } from "@/data/brand";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ValuesSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Photo
          photo={photos.portrait}
          sizes="(min-width: 1024px) 34rem, 100vw"
          className="petal min-h-96"
        />
        <div>
          <SectionHeading title="The values that guide our work" />
          <dl className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {values.map((value) => (
              <Reveal key={value.title}>
                <dt className="title-md">{value.title}</dt>
                <dd className="mt-2 text-ink-soft">{value.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
