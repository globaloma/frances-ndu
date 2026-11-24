import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";

export function AboutPreview() {
  return (
    <section className="relative bg-ivory py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute -bottom-5 -left-5 hidden h-full w-full border border-gold/40 lg:block" />
          <ImagePlaceholder
            ratio="portrait"
            tone="navy"
            label="Frances Ndu"
            className="relative shadow-[var(--shadow-soft)]"
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow text-gold-600">About Frances</span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-serif text-[2rem] font-medium leading-[1.1] text-navy-900 sm:text-[2.8rem] balance">
              A woman building the room she once wished existed.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-charcoal-soft">
              <p>
                Frances Ndu created this ecosystem for the ambitious, growth oriented
                woman who values depth over surface. The woman who is capable and
                driven, yet quietly craves a space where she can exhale, be herself,
                and be met by equals.
              </p>
              <p>
                Her work brings together wellness, lifestyle, leadership and genuine
                community, so that success never has to come at the cost of wellbeing.
              </p>
              <p className="text-sm italic text-charcoal-soft/70">
                Full biography and professional background to follow.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9">
              <Button href="/about" variant="primary" withArrow>
                Read More
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
