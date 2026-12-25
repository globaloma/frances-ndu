import { Reveal } from "@/components/ui/reveal";

export function IntroSection() {
  return (
    <section className="bg-navy text-white">
      <Reveal className="wrap grid gap-8 py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <h2 className="title-lg">
          Supporting personal growth, professional development and wellbeing.
        </h2>
        <div className="space-y-5 self-end text-lg">
          <p>
            We support women in developing their skills, building confidence,
            improving their wellbeing and strengthening their financial knowledge.
          </p>
          <p>
            We also work with organisations to develop their people through training
            in leadership, communication and professional skills.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
