import { Button } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";

export function AboutPreview() {
  return (
    <section className="bg-mist">
      <Reveal className="wrap grid items-end gap-10 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <p>
          <span className="block text-[clamp(5.5rem,16vw,13.5rem)] font-black leading-[0.8] tracking-[-0.06em] text-navy">
            3,000
          </span>
          <span className="mt-6 block max-w-sm text-xl font-semibold leading-snug">
            The approximate number of married women Frances has coached in Zamfara
            State.
          </span>
        </p>
        <div>
          <h2 className="title-lg">Meet Frances Ndu</h2>
          <div className="mt-6 space-y-5 text-lg">
            <p>
              Frances is the founder of Frances Ndu Consults. Her work focuses on
              personal development, leadership, coaching and women&apos;s wellness.
            </p>
            <p>
              She has delivered soft skills training in many different settings, and
              continues to help women develop their abilities and organisations
              strengthen the skills of their people.
            </p>
          </div>
          <Button href="/about" variant="ink" size="lg" className="mt-8">
            Read her story
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
