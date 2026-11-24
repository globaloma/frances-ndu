import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between border border-gold/15 bg-navy-850 p-9">
      <div>
        <span className="font-serif text-6xl leading-none text-gold/40" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote className="-mt-4 font-serif text-xl leading-relaxed text-ivory/90">
          {testimonial.quote}
        </blockquote>
      </div>
      <figcaption className="mt-8 border-t border-gold/15 pt-6">
        <div className="text-sm font-medium uppercase tracking-[0.14em] text-gold-300">
          {testimonial.name}
        </div>
        <div className="mt-1 text-xs text-ivory/50">{testimonial.role}</div>
      </figcaption>
    </figure>
  );
}
