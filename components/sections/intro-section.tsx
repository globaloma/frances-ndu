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
						<span className="eyebrow text-gold-600">What We Do</span>
						<span className="h-px w-8 bg-gold" />
					</div>
				</Reveal>

				<Reveal delay={0.05}>
					<h2 className="balance mx-auto mt-9 max-w-4xl font-serif text-[1.8rem] font-medium leading-[1.3] text-navy-900 sm:text-[2.4rem] sm:leading-[1.28]">
						Supporting Personal Growth, Professional Development and Wellbeing.
					</h2>
				</Reveal>

				<Reveal delay={0.1}>
					<p className="mx-auto mt-8 max-w-3xl text-[1.05rem] leading-relaxed text-charcoal-soft">
						Frances Ndu Consults provides leadership training, coaching and
						women's wellness initiatives. We support women in developing their
						skills, building confidence, improving their wellbeing and
						strengthening their financial knowledge.
					</p>
				</Reveal>

				<Reveal delay={0.15}>
					<p className="mx-auto mt-5 max-w-3xl text-[1.05rem] leading-relaxed text-charcoal-soft">
						We also work with organisations to develop their people through
						training in leadership, communication and professional skills.
					</p>
				</Reveal>

				<Reveal delay={0.2}>
					<div className="mt-10 flex justify-center">
						<TextLink href="/about">Discover our story</TextLink>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
