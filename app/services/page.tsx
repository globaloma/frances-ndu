import type { Metadata } from "next";
import { services } from "@/data/services";
import { PageHero } from "@/components/ui/page-hero";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/buttons";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
	title: "Services",
	description:
		"Explore soft skills training, personal development, financial empowerment and women's wellness at Frances Ndu Consults.",
};

export default function ServicesPage() {
	return (
		<>
			<PageHero
				eyebrow="Our Services"
				title="Support for Your Personal, Professional and Financial Growth."
				lead="Frances Ndu Consults supports women through personal development, financial empowerment and wellness activities. We also provide soft skills training for individuals and organisations."
				breadcrumb={[
					{ label: "Home", href: "/" },
					{ label: "Services", href: "/services" },
				]}
			/>

			<section className="bg-ivory">
				{services.map((service, i) => {
					const reversed = i % 2 === 1;

					const coverageItems = service.topics.map((topic) => topic.title);

					return (
						<div
							key={service.slug}
							className={cn(
								"border-b border-navy-900/10 py-20 sm:py-24",
								i === 0 && "pt-20 sm:pt-24",
							)}>
							<div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
								<Reveal className={cn("relative", reversed && "lg:order-2")}>
									<span className="absolute left-5 top-5 z-10 font-serif text-6xl text-ivory/80">
										{String(i + 1).padStart(2, "0")}
									</span>

									<ImagePlaceholder
										ratio="landscape"
										tone={reversed ? "gold" : "navy"}
										label={service.shortTitle}
									/>
								</Reveal>

								<div className={cn(reversed && "lg:order-1")}>
									<Reveal>
										<span className="flex h-12 w-12 items-center justify-center border border-gold/30 text-gold-600">
											<Icon name={service.icon} className="h-6 w-6" />
										</span>
									</Reveal>

									<Reveal delay={0.05}>
										<h2 className="mt-6 font-serif text-[2rem] font-medium leading-[1.1] text-navy-900 sm:text-[2.6rem]">
											{service.title}
										</h2>
									</Reveal>

									<Reveal delay={0.1}>
										<p className="mt-4 text-[1.02rem] leading-relaxed text-charcoal-soft">
											{service.intro}
										</p>
									</Reveal>

									{coverageItems.length > 0 && (
										<Reveal delay={0.15}>
											<div className="mt-7">
												<span className="eyebrow text-gold-600">
													Areas of Focus
												</span>

												<ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
													{coverageItems.slice(0, 4).map((item) => (
														<li
															key={item}
															className="flex items-center gap-2.5 text-sm text-charcoal">
															<span className="h-1.5 w-1.5 flex-none rounded-full bg-gold" />
															{item}
														</li>
													))}
												</ul>
											</div>
										</Reveal>
									)}

									<Reveal delay={0.2}>
										<div className="mt-8">
											<TextLink href={`/services/${service.slug}`}>
												Learn More
											</TextLink>
										</div>
									</Reveal>
								</div>
							</div>
						</div>
					);
				})}
			</section>

			<ConsultationCTA />
		</>
	);
}
