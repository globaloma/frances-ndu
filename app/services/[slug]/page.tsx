import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { services, getService } from "@/data/services";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { FAQAccordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export function generateStaticParams() {
	return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const service = getService(slug);

	if (!service) return { title: "Service" };

	return {
		title: service.title,
		description: service.intro,
	};
}

export default async function ServicePage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const service = getService(slug);

	if (!service) notFound();

	const enquiryMessage = `Hello Frances, I am interested in your ${service.title} service. Please share more details and the available options.`;

	return (
		<>
			<PageHero
				eyebrow={service.eyebrow}
				title={service.title}
				lead={service.intro}
				breadcrumb={[
					{ label: "Home", href: "/" },
					{ label: "Services", href: "/services" },
					{ label: service.shortTitle, href: `/services/${service.slug}` },
				]}>
				<WhatsAppButton
					variant="gold"
					size="lg"
					label="Enquire About This Service"
					message={enquiryMessage}
				/>
			</PageHero>

			<section className="bg-ivory py-24 sm:py-28">
				<div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
					<Reveal className="relative">
						<div className="absolute -right-4 -top-4 hidden h-full w-full border border-gold/40 lg:block" />
						<ImagePlaceholder
							ratio="landscape"
							tone="navy"
							label={service.shortTitle}
							className="relative"
						/>
					</Reveal>

					<div>
						<SectionHeading
							eyebrow="About This Service"
							title={service.tagline}
						/>
						<Reveal delay={0.1}>
							<p className="mt-6 text-[1.05rem] leading-relaxed text-charcoal-soft">
								{service.overview}
							</p>
						</Reveal>
					</div>
				</div>
			</section>

			<section className="bg-cream py-24 sm:py-28">
				<div className="mx-auto max-w-7xl px-5 sm:px-8">
					<SectionHeading
						eyebrow="Areas of Focus"
						title="What this service covers."
						lead="Explore the key areas covered within this service."
					/>

					<div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{service.topics.map((topic, index) => (
							<Reveal key={topic.title} delay={(index % 3) * 0.08}>
								<article className="h-full border border-navy-900/10 bg-white p-7">
									<span className="flex h-11 w-11 items-center justify-center border border-gold/30 text-gold-600">
										<Icon name={service.icon} className="h-5 w-5" />
									</span>
									<h3 className="mt-5 font-serif text-xl text-navy-900">
										{topic.title}
									</h3>
									<p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
										{topic.description}
									</p>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="bg-ivory py-20 sm:py-24">
				<div className="mx-auto max-w-4xl px-5 sm:px-8">
					<SectionHeading
						eyebrow="Who Can Enquire"
						title="Who this service may be relevant for."
						align="center"
					/>

					<ul className="mx-auto mt-9 max-w-2xl space-y-4">
						{service.audience.map((item) => (
							<li
								key={item}
								className="flex items-start gap-3 border-b border-navy-900/10 pb-4 text-charcoal">
								<span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-gold" />
								{item}
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="bg-cream py-24 sm:py-28">
				<div className="mx-auto max-w-7xl px-5 sm:px-8">
					<SectionHeading
						eyebrow="How This Service Can Help"
						title="Areas of value and development."
					/>

					<div className="mt-12 grid gap-6 md:grid-cols-2">
						{service.benefits.map((benefit, index) => (
							<Reveal key={benefit.title} delay={index * 0.08}>
								<article className="flex h-full gap-4 border border-navy-900/10 bg-white p-7">
									<span className="flex h-10 w-10 flex-none items-center justify-center border border-gold/30 text-gold-600">
										<Check className="h-5 w-5" />
									</span>
									<div>
										<h3 className="font-serif text-xl text-navy-900">
											{benefit.title}
										</h3>
										<p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
											{benefit.description}
										</p>
									</div>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="bg-ivory py-24 sm:py-28">
				<div className="mx-auto max-w-5xl px-5 sm:px-8">
					<SectionHeading
						eyebrow="The Approach"
						title="How to get started."
						lead="Here are the steps for making an enquiry and exploring this service."
					/>

					<div className="mt-12 space-y-6">
						{service.process.map((step, index) => (
							<Reveal key={step.title} delay={index * 0.08}>
								<div className="flex gap-5 border-b border-navy-900/10 pb-6">
									<span className="font-serif text-2xl text-gold-600">
										{String(index + 1).padStart(2, "0")}
									</span>
									<div>
										<h3 className="font-serif text-xl text-navy-900">
											{step.title}
										</h3>
										<p className="mt-2 leading-relaxed text-charcoal-soft">
											{step.description}
										</p>
									</div>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			{service.faqs.length > 0 && (
				<section className="bg-cream py-24 sm:py-28">
					<div className="mx-auto max-w-4xl px-5 sm:px-8">
						<SectionHeading
							eyebrow="Common Questions"
							title="Frequently asked questions."
							align="center"
						/>

						<div className="mt-12">
							<FAQAccordion items={service.faqs} />
						</div>
					</div>
				</section>
			)}

			{service.relatedProgrammes.length > 0 && (
				<section className="bg-ivory py-20 sm:py-24">
					<div className="mx-auto max-w-7xl px-5 sm:px-8">
						<SectionHeading
							eyebrow="Explore Further"
							title="Related programmes and experiences."
						/>

						<div className="mt-10 grid gap-4 sm:grid-cols-2">
							{service.relatedProgrammes.map((programme) => (
								<div
									key={programme}
									className="flex items-center justify-between border border-navy-900/10 bg-white p-6">
									<span className="font-serif text-lg text-navy-900">
										{programme}
									</span>
									<ArrowRight className="h-5 w-5 text-gold-600" />
								</div>
							))}
						</div>
					</div>
				</section>
			)}

			<ConsultationCTA
				eyebrow="Make an Enquiry"
				heading="Would you like to know more?"
				text="Send an enquiry to learn more about this service and discuss the options available."
				message={enquiryMessage}
			/>
		</>
	);
}
