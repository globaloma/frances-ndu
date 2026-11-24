import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Reveal } from "@/components/ui/reveal";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-ivory grain sm:py-28">
      <div className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="In Their Words"
          title="Voices from the circle."
          lead="The quotes below are sample placeholders that show the layout. Real, approved member testimonials will replace them."
          tone="light"
          align="center"
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={(i % 3) * 0.1}>
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
