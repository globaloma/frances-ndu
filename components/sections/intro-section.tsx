import { TextLink } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";
import { vision } from "@/data/brand";

export function IntroSection() {
  return (
    <section className="relative bg-ivory py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow text-gold-600">The Ethos</span>
            <span className="h-px w-8 bg-gold" />
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mx-auto mt-9 max-w-4xl font-serif text-[1.8rem] font-medium leading-[1.3] text-navy-900 sm:text-[2.4rem] sm:leading-[1.28] balance">
            {vision}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-charcoal-soft">
            Frances Ndu began with a simple belief. Women rise higher, and far more
            joyfully, when they are surrounded by other women who want to see them win.
            This is a space built for exactly that.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex justify-center">
            <TextLink href="/about">Discover our story</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
