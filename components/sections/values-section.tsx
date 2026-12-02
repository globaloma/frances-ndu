import { SectionHeading } from "@/components/ui/section-heading";
import { ValueCard } from "@/components/cards/value-card";
import { Reveal } from "@/components/ui/reveal";
import { values } from "@/data/brand";

export function ValuesSection() {
	return (
		<section className="relative overflow-hidden bg-navy-900 py-24 text-ivory grain sm:py-28">
			<div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

			<div className="relative mx-auto max-w-7xl px-5 sm:px-8">
				<SectionHeading
					eyebrow="What We Believe"
					title="The values that guide our work and impact."
					lead="Our values shape how we teach, empower and support women and organisations. They guide every conversation, learning experience and opportunity for growth."
					tone="light"
				/>

				<div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
					{values.map((value, i) => (
						<Reveal key={value.title} delay={(i % 3) * 0.08}>
							<ValueCard value={value} />
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
