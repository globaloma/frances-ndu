import { Button } from "@/components/ui/buttons";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      {/* soft decorative glows */}
      <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-navy-900/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-24">
        {/* Left */}
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="eyebrow text-gold-600">Women. Growth. Leadership.</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-7 font-serif text-[2.9rem] font-medium leading-[1.02] text-navy-900 sm:text-6xl lg:text-[4.4rem] balance">
              Empowering women to grow, lead and thrive.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal-soft">
              A private wellness and lifestyle ecosystem for ambitious women. A place
              where relaxation meets influence, connection leads to opportunity, and
              you are met with depth rather than surface.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href="/services" variant="primary" size="lg" withArrow>
                Explore Our Services
              </Button>
              <WhatsAppButton variant="outline" size="lg" withArrow={false} />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-navy-900/10 pt-7">
              {["Wellness", "Leadership", "Community"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  <span className="text-[0.72rem] uppercase tracking-[0.18em] text-charcoal-soft">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right */}
        <Reveal delay={0.15} className="relative">
          <div className="relative">
            {/* offset gold frame */}
            <div className="absolute -right-4 -top-4 hidden h-full w-full border border-gold/40 sm:block" />
            <ImagePlaceholder
              ratio="tall"
              tone="navy"
              label="Portrait of Frances"
              className="relative shadow-[var(--shadow-soft)]"
            />
            {/* floating badge */}
            <div className="absolute -bottom-6 -left-6 hidden max-w-[14rem] border border-gold/30 bg-cream p-5 shadow-[var(--shadow-card)] sm:block">
              <Sparkles className="h-5 w-5 text-gold-600" strokeWidth={1.5} />
              <p className="mt-3 font-serif text-lg leading-snug text-navy-900">
                Where ambition and wellbeing finally meet.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
