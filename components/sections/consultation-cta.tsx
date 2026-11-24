import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Reveal } from "@/components/ui/reveal";

/**
 * Forest of the brand: the recurring call to action on a deep navy field.
 * Reused on the homepage, service pages, about and more.
 */
export function ConsultationCTA({
  eyebrow = "Begin",
  heading = "Your growth deserves intention.",
  text = "Step into a space built for women who choose depth over surface. Start with a private conversation, with no pressure and no performance.",
  message,
}: {
  eyebrow?: string;
  heading?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-ivory grain sm:py-28">
      <div className="absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow text-gold-300">{eyebrow}</span>
            <span className="h-px w-8 bg-gold" />
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-7 max-w-3xl font-serif text-[2.4rem] font-medium leading-[1.08] sm:text-5xl balance">
            {heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ivory/70">
            {text}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton variant="gold" size="lg" message={message} />
            <span className="text-xs uppercase tracking-[0.18em] text-ivory/40">
              Opens WhatsApp
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
