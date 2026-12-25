import type { Metadata } from "next";
import Link from "next/link";
import { photos, servicePhotos } from "@/data/images";
import { mission, vision } from "@/data/brand";
import { services } from "@/data/services";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { VideoSection } from "@/components/sections/video-section";
import { PageHero } from "@/components/ui/page-hero";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Frances Ndu Consults, a consulting and empowerment firm advancing personal development, professional excellence, women's wellness and sustainable wealth creation.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Helping women grow, build wealth and live better"
        lead="We help women develop their potential, build financial confidence, improve their wellbeing and create opportunities for a better future."
        photo={photos.conversation}
        tone="navyLight"
      />

      <section className="py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Photo
            photo={photos.frances}
            sizes="(min-width: 1024px) 34rem, 100vw"
            className="petal aspect-square"
          />
          <Reveal>
            <h2 className="title-lg">Meet Frances</h2>
            <div className="mt-6 space-y-5 text-lg text-ink-soft">
              <p>
                Frances Ndu is passionate about helping people grow, discover their
                potential and build better lives.
              </p>
              <p>
                Through Frances Ndu Consults, she brings together personal development,
                leadership, women&apos;s wellness, real estate and wealth creation to
                help women take meaningful steps towards their goals.
              </p>
              <p>
                Her work is built around a simple belief: every woman deserves the
                opportunity to grow, become financially independent and live a
                fulfilling life.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy text-white">
        <Reveal className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <p className="title-lg text-balance">
            Real growth happens in rooms where women feel safe enough to be honest, and
            supported enough to rise.
          </p>
          <p className="self-end text-lg">
            Frances believes in carefully planned experiences, in confidentiality, and
            in a sisterhood where women work together instead of competing.
          </p>
        </Reveal>
      </section>

      <section className="py-20 sm:py-28">
        <Reveal className="wrap grid gap-8 lg:grid-cols-2 lg:gap-20">
          <h2 className="title-lg">Years of experience in training and facilitation</h2>
          <p className="text-lg text-ink-soft lg:pt-2">
            Frances has spent years working in training, facilitation and personal
            development. Her experience includes engagements involving the World Trade
            Organization, the International Trade Centre, embassies and the Nigerian
            Society of Engineers.
          </p>
        </Reveal>
      </section>

      <VideoSection />

      <section className="grid lg:grid-cols-2">
        <div className="bg-mist px-5 py-16 sm:px-8 sm:py-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
          <h2 className="title-lg">Our mission</h2>
          <p className="mt-6 text-xl font-medium leading-relaxed">{mission}</p>
        </div>
        <div className="bg-stone px-5 py-16 sm:px-8 sm:py-24 lg:px-16">
          <h2 className="title-lg">Our vision</h2>
          <p className="mt-6 text-xl font-medium leading-relaxed">{vision}</p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHeading
            title="Where Frances focuses her work"
            lead={`Based in ${siteConfig.contact.location}.`}
          />
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="group block">
                  <Photo
                    photo={servicePhotos[service.slug].main}
                    sizes="(min-width: 768px) 26rem, 100vw"
                    className="aspect-[4/3]"
                    imageClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <h3 className="title-md mt-5 transition-colors group-hover:text-gold-dark">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-ink-soft">{service.eyebrow}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationCTA
        text="If you would like to develop your skills, explore coaching or improve your wellbeing, start a conversation with Frances and her team."
        photo={photos.gathering}
      />
    </>
  );
}
