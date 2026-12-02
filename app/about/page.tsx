import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { mission, vision } from "@/data/brand";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/config";
import Image from "next/image";

export const metadata = {
	title: "About",
	description:
		"Learn about Frances Ndu Consults, a multidisciplinary consulting and empowerment firm advancing personal development, professional excellence, women's wellness and sustainable wealth creation.",
};

export default function AboutPage() {
	return (
		<>
			<PageHero
				eyebrow="About  Frances Ndu Consults"
				title="Helping Women Grow, Build Wealth and Live Better."
				lead="We help women develop their potential, build financial confidence, improve their wellbeing and create opportunities for a better future."
				breadcrumb={[
					{ label: "Home", href: "/" },
					{ label: "About", href: "/about" },
				]}
			/>

			{/* Meet Frances */}
			<section className="bg-ivory py-24 sm:py-28">
				<div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
					<Reveal className="relative mx-auto w-full max-w-md">
						<Image
							src="/images/frances-ndu.jpeg"
							alt="Frances Ndu, founder of Frances Ndu Consults"
							width={600}
							height={750}
							priority
							className="block aspect-[4/5] w-full rounded-2xl object-cover object-center shadow-[var(--shadow-soft)]"
						/>
					</Reveal>

					<div>
						<SectionHeading
							eyebrow="Meet Frances"
							title="Helping Women Become More."
						/>
						<Reveal delay={0.1}>
							<div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-charcoal-soft">
								<p>
									Frances Ndu is passionate about helping people grow, discover
									their potential and build better lives.
								</p>

								<p>
									Through Frances Ndu Consults, she brings together personal
									development, leadership, women&apos;s wellness, real estate
									and wealth creation to help women take meaningful steps
									towards their goals.
								</p>

								<p>
									Her work is built around a simple belief: every woman deserves
									the opportunity to grow, become financially independent and
									live a fulfilling life.
								</p>
							</div>
						</Reveal>
					</div>
				</div>
			</section>

			{/* Her philosophy */}
			<section className="relative overflow-hidden bg-navy-900 py-24 text-ivory grain sm:py-28">
				<div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
				<div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
					<div className="flex items-center justify-center gap-3">
						<span className="h-px w-8 bg-gold" />
						<span className="eyebrow text-gold-300">Her Philosophy</span>
						<span className="h-px w-8 bg-gold" />
					</div>
					<Reveal delay={0.05}>
						<p className="mx-auto mt-8 font-serif text-[1.7rem] font-medium leading-[1.3] sm:text-[2.2rem] sm:leading-[1.3] balance">
							Depth over surface. Always. Real growth happens in rooms where
							women feel safe enough to be honest, and supported enough to rise.
						</p>
					</Reveal>
					<Reveal delay={0.1}>
						<p className="mx-auto mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-ivory/70">
							She believes in curated experiences over random events, in
							confidentiality as a foundation rather than a feature, and in a
							sisterhood where collaboration quietly replaces competition.
						</p>
					</Reveal>
				</div>
			</section>

			{/* Professional Experience */}
			<section className="bg-ivory py-20 sm:py-24">
				<div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
					<SectionHeading
						eyebrow="Professional Experience"
						title="Experience that supports meaningful growth."
						align="center"
					/>

					<Reveal delay={0.1}>
						<p className="mt-6 text-[1.05rem] leading-relaxed text-charcoal-soft">
							Frances has spent years working in training, facilitation and
							personal development. Her experience includes engagements
							involving the World Trade Organization, the International Trade
							Centre, embassies and the Nigerian Society of Engineers.
						</p>
					</Reveal>
				</div>
			</section>

			{/* Video Testimonials */}
			<section className="bg-cream py-24 sm:py-28">
				<div className="mx-auto max-w-7xl px-5 sm:px-8">
					<SectionHeading
						eyebrow="Client Experiences"
						title="Hear from Those We Have Worked With."
						align="center"
					/>

					<p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-charcoal-soft">
						Listen to people share their experiences and perspectives.
					</p>

					<div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
						<Reveal>
							<div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[var(--shadow-soft)]">
								<video
									controls
									playsInline
									preload="metadata"
									className="aspect-video w-full bg-navy-900 object-contain"
									aria-label="First client video testimonial">
									<source
										src="/videos/frances-udu-testimonial1.mp4"
										type="video/mp4"
									/>
									Your browser does not support video playback.
								</video>

								<div className="p-6">
									<h3 className="font-serif text-xl text-navy-900">
										Wealth Creation Hub Testimonial
									</h3>

									<p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
										A client shares her experience at our Wealth Creation Hub
										event held at Top Golf Club, Abuja. She talks about how our
										support helped her get started in real estate and work
										towards achieving good returns on her investment.
									</p>
								</div>
							</div>
						</Reveal>

						<Reveal delay={0.1}>
							<div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[var(--shadow-soft)]">
								<video
									controls
									playsInline
									preload="metadata"
									className="aspect-video w-full bg-navy-900 object-contain"
									aria-label="Second client video testimonial">
									<source
										src="/videos/frances-udu-testimonial-2.mp4"
										type="video/mp4"
									/>
									Your browser does not support video playback.
								</video>
								<div className="p-6">
									<h3 className="font-serif text-xl text-navy-900">
										Wealth Creation Hub Testimonial
									</h3>

									<p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
										A client shares her experience at our Wealth Creation Hub
										event held at Top Golf Club, Abuja. She talks about how our
										support helped her get started in real estate and work
										towards achieving good returns on her investment.
									</p>
								</div>
							</div>
						</Reveal>
					</div>
				</div>
			</section>

			{/* Our Location */}
			<section className="bg-cream py-16 sm:py-20">
				<div className="mx-auto max-w-7xl px-5 sm:px-8">
					<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
						<span className="flex h-12 w-12 items-center justify-center border border-gold/40 text-gold-600">
							<Icon name="map" className="h-5 w-5" />
						</span>

						<p className="eyebrow mt-5 text-gold-600">Our Location</p>

						<h2 className="mt-3 font-serif text-3xl text-navy-900">
							Where We Are Based
						</h2>

						<p className="mt-3 text-charcoal-soft">
							{siteConfig.contact.location}
						</p>
					</div>
				</div>
			</section>

			{/* Mission and vision */}
			<section className="bg-cream py-24 sm:py-28">
				<div className="mx-auto max-w-7xl px-5 sm:px-8">
					<div className="grid gap-6 lg:grid-cols-2">
						<Reveal>
							<div className="flex h-full flex-col border border-navy-900/10 bg-white p-10">
								<span className="eyebrow text-gold-600">Our Mission</span>
								<p className="mt-6 font-serif text-[1.5rem] leading-[1.35] text-navy-900">
									{mission}
								</p>
							</div>
						</Reveal>
						<Reveal delay={0.1}>
							<div className="flex h-full flex-col border border-gold/30 bg-navy-900 p-10 text-ivory grain">
								<span className="eyebrow text-gold-300">Our Vision</span>
								<p className="mt-6 font-serif text-[1.5rem] leading-[1.35]">
									{vision}
								</p>
							</div>
						</Reveal>
					</div>
				</div>
			</section>

			{/* Areas of expertise */}
			<section className="bg-ivory py-24 sm:py-28">
				<div className="mx-auto max-w-7xl px-5 sm:px-8">
					<SectionHeading
						eyebrow="Areas of Expertise"
						title="Where Frances focuses her work."
						align="center"
					/>
					<div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{services.map((service, i) => (
							<Reveal key={service.slug} delay={(i % 3) * 0.07}>
								<div className="flex h-full items-start gap-4 border border-navy-900/10 bg-cream p-6">
									<span className="flex h-11 w-11 flex-none items-center justify-center border border-gold/30 text-gold-600">
										<Icon name={service.icon} className="h-5 w-5" />
									</span>
									<div>
										<h3 className="font-serif text-lg text-navy-900">
											{service.shortTitle}
										</h3>
										<p className="mt-1 text-sm leading-relaxed text-charcoal-soft">
											{service.eyebrow}
										</p>
									</div>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<ConsultationCTA
				heading="Take the next step in your growth."
				text="If you are ready to develop your skills, explore coaching or improve your wellbeing, start a conversation with Frances and her team."
			/>
		</>
	);
}
