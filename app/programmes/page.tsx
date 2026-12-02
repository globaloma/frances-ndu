import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { programmes, pastHighlights } from "@/data/programmes";

export const metadata: Metadata = {
	title: "Programmes and Events",
	description:
		"Explore women's wellness programmes, activities and events from Frances Ndu Consults.",
};

export default function ProgrammesPage() {
	const upcoming = programmes.filter(
		(programme) =>
			programme.status === "Upcoming" || programme.status === "Featured",
	);
	const past = pastHighlights;

	return (
		<>
			<PageHero
				eyebrow="Programmes and Events"
				title="Experiences that bring women together."
				lead="Discover wellness activities, gatherings and programmes organised by Frances Ndu Consults. Details will be published as each event is confirmed."
				breadcrumb={[
					{ label: "Home", href: "/" },
					{ label: "Programmes", href: "/programmes" },
				]}
			/>

			<section className="bg-ivory py-24 sm:py-28">
				<div className="mx-auto max-w-7xl px-5 sm:px-8">
					<SectionHeading
						eyebrow="Upcoming"
						title="Upcoming programmes and events."
						lead="Enquire about upcoming activities and receive information about dates, venues and participation."
					/>

					{upcoming.length > 0 ?
						<div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
							{upcoming.map((programme, index) => (
								<Reveal key={programme.slug} delay={(index % 3) * 0.08}>
									<article className="flex h-full flex-col border border-navy-900/10 bg-white p-8">
										<span className="eyebrow text-gold-600">
											{programme.category}
										</span>
										<h3 className="mt-4 font-serif text-2xl text-navy-900">
											{programme.title}
										</h3>
										<p className="mt-4 flex-1 leading-relaxed text-charcoal-soft">
											{programme.description}
										</p>
										<div className="mt-6 space-y-1 text-sm text-charcoal-soft">
											<p>{programme.date}</p>
											<p>{programme.location}</p>
										</div>
										<div className="mt-7">
											<WhatsAppButton
												label="Enquire About This Event"
												message={`Hello Frances, I would like more information about ${programme.title}, including participation details and fees.`}
											/>
										</div>
									</article>
								</Reveal>
							))}
						</div>
					:	<Reveal>
							<div className="mt-12 border border-navy-900/10 bg-white px-6 py-12 text-center">
								<h3 className="font-serif text-2xl text-navy-900">
									Event details are being updated.
								</h3>
								<p className="mx-auto mt-3 max-w-xl leading-relaxed text-charcoal-soft">
									Contact Frances Ndu Consults to ask about upcoming wellness
									activities, programmes and participation options.
								</p>
								<div className="mt-7">
									<WhatsAppButton
										label="Ask About Upcoming Events"
										message="Hello Frances, please let me know about your upcoming wellness programmes, events and participation options."
									/>
								</div>
							</div>
						</Reveal>
					}
				</div>
			</section>

			{past.length > 0 && (
				<section className="bg-cream py-24 sm:py-28">
					<div className="mx-auto max-w-7xl px-5 sm:px-8">
						<SectionHeading
							eyebrow="Past Highlights"
							title="Moments from previous programmes."
						/>
						<div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
							{past.map((item, index) => (
								<Reveal key={item.title} delay={(index % 4) * 0.07}>
									<article className="border border-navy-900/10 bg-white p-6">
										<span className="eyebrow text-gold-600">
											{item.caption}
										</span>
										<h3 className="mt-3 font-serif text-xl text-navy-900">
											{item.title}
										</h3>
									</article>
								</Reveal>
							))}
						</div>
					</div>
				</section>
			)}

			<ConsultationCTA
				eyebrow="Get Involved"
				heading="Find out what's coming up."
				text="Contact the team to learn about upcoming wellness activities, programme details and participation options."
				message="Hello Frances, I am interested in your wellness programmes and upcoming events. Please share more information about participation and fees."
			/>
		</>
	);
}
