import Image from "next/image";
import { Button } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";

export function AboutPreview() {
	return (
		<section className="relative bg-ivory py-24 sm:py-28">
			<div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
				<Reveal className="relative order-2 lg:order-1">
					<div className="absolute -bottom-5 -left-5 hidden h-full w-full border border-gold/40 lg:block" />

					<div className="relative aspect-[4/5] overflow-hidden shadow-[var(--shadow-soft)]">
						<Image
							src="/images/frances-ndu.jpeg"
							alt="Frances Ndu"
							fill
							sizes="(min-width: 1024px) 50vw, 100vw"
							className="object-cover"
						/>
					</div>
				</Reveal>

				<div className="order-1 lg:order-2">
					<Reveal>
						<div className="flex items-center gap-3">
							<span className="h-px w-8 bg-gold" />
							<span className="eyebrow text-gold-600">Meet Frances Ndu</span>
						</div>
					</Reveal>
					<Reveal delay={0.05}>
						<h2 className="mt-6 font-serif text-[2rem] font-medium leading-[1.1] text-navy-900 sm:text-[2.8rem] balance">
							Experience Driven by a Commitment to Growth.{" "}
						</h2>
					</Reveal>
					<Reveal delay={0.1}>
						<div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-charcoal-soft">
							<p>
								Frances Ndu is the founder of Frances Ndu Consults. Her work
								focuses on personal development, leadership, coaching and
								women's wellness.
							</p>

							<p>
								Her experience includes delivering soft skills training in
								different settings and coaching approximately 3,000 married
								women in Zamfara State.
							</p>

							<p>
								Through Frances Ndu Consults, she continues to support women in
								developing their abilities and organisations in strengthening
								the skills of their people.
							</p>
						</div>
					</Reveal>
					<Reveal delay={0.15}>
						<div className="mt-9">
							<Button href="/about" variant="primary" withArrow>
								Read More About Frances
							</Button>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
