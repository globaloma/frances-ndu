import { Reveal } from "@/components/ui/reveal";
import { NewsletterForm } from "@/components/forms/newsletter-form";

export function NewsletterSection() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-ivory grain">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow text-gold-300">The Community</span>
            </div>
            <h2 className="mt-6 font-serif text-[2rem] font-medium leading-[1.12] text-ivory sm:text-[2.6rem] balance">
              Stay close to what we are building.
            </h2>
            <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-ivory/70">
              Occasional notes on upcoming programmes, wellness and the quiet art of
              living with more intention. No noise, ever.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <NewsletterForm />
        </Reveal>
      </div>
    </section>
  );
}
