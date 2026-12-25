import { photos } from "@/data/images";
import { Button } from "@/components/ui/buttons";
import { Photo } from "@/components/ui/photo";

export function OrganisationsSection() {
  return (
    <section className="grid bg-navy text-white lg:grid-cols-[1.25fr_1fr]">
      <Photo
        photo={photos.team}
        sizes="(min-width: 1024px) 56vw, 100vw"
        className="min-h-80 lg:min-h-[38rem]"
      />
      <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-16">
        <h2 className="title-lg">Develop your people. Strengthen your organisation.</h2>
        <p className="mt-6 max-w-lg text-lg text-white/85">
          Skills, confidence and communication shape how well an organisation works.
          We support staff development through training in leadership, communication
          and professional skills.
        </p>
        <Button href="/contact" size="lg" className="mt-9 self-start">
          Ask about staff training
        </Button>
      </div>
    </section>
  );
}
