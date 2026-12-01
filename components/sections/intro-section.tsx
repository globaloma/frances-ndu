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
						<span className="eyebrow text-gold-600">Who We Are</span>
						<span className="h-px w-8 bg-gold" />
					</div>
				</Reveal>
				<Reveal delay={0.05}>
					<p className="mx-auto mt-9 max-w-4xl font-serif text-[1.8rem] font-medium leading-[1.3] text-navy-900 sm:text-[2.4rem] sm:leading-[1.28] balance">
						{vision}
					</p>
				</Reveal>
				<Reveal delay={0.1}>
					<p className="mx-auto mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-charcoal-soft">
						Frances Ndu Consults is a multidisciplinary consulting and
						empowerment firm committed to advancing personal development,
						professional excellence, women's wellness, financial empowerment and
						sustainable wealth creation. Founded by Frances Ndu, the firm was
						established on the belief that meaningful transformation begins with
						empowering people, developing their potential and creating access to
						opportunities that improve lives. We operate across consulting and
						professional development, leadership and capacity building, women's
						wellness, real estate consulting and wealth creation.
					</p>
				</Reveal>
				<Reveal delay={0.15}>
					<div className="mt-10 flex justify-center">
						<TextLink href="/about">Discover our story</TextLink>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
