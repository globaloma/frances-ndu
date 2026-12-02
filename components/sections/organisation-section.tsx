import { Button } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";

export function OrganisationsSection() {
	return (
		<section className="bg-cream py-20 sm:py-24">
			<div className="mx-auto max-w-7xl px-5 sm:px-8">
				<div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
					<Reveal>
						<div>
							<div className="flex items-center gap-3">
								<span className="h-px w-10 bg-gold" />
								<span className="eyebrow text-gold-600">For Organisations</span>
							</div>

							<h2 className="mt-6 max-w-xl font-serif text-4xl font-medium leading-tight text-navy-900 sm:text-5xl">
								Developing People. Strengthening Organisations.
							</h2>
						</div>
					</Reveal>

					<Reveal delay={0.1}>
						<div>
							<p className="text-lg leading-relaxed text-charcoal-soft">
								The skills, confidence and communication of people contribute to
								how well an organisation works. Frances Ndu Consults also works
								with organisations to support staff development through training
								in leadership, communication and professional skills.
							</p>

							<div className="mt-8">
								<Button href="/contact" variant="outline" withArrow>
									Enquire About Organisational Training
								</Button>
							</div>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
