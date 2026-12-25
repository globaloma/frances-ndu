import type { Metadata } from "next";
import { photos } from "@/data/images";
import { programmes, pastHighlights } from "@/data/programmes";
import { ProgrammeCard } from "@/components/cards/programme-card";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { PageHero } from "@/components/ui/page-hero";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export const metadata: Metadata = {
  title: "Programmes and Events",
  description:
    "Explore women's wellness programmes, activities and events from Frances Ndu Consults.",
};

export default function ProgrammesPage() {
  const upcoming = programmes.filter(
    (programme) => programme.status === "Upcoming" || programme.status === "Featured"
  );

  return (
    <>
      <PageHero
        title="Experiences that bring women together"
        lead="Wellness activities, gatherings and programmes organised by Frances Ndu Consults."
        photo={photos.friends}
        tone="mist"
      />

      {upcoming.length > 0 ? (
        <section className="py-20 sm:py-28">
          <div className="wrap">
            <SectionHeading title="Upcoming programmes and events" />
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((programme) => (
                <ProgrammeCard key={programme.slug} programme={programme} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-20 sm:py-28">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <SectionHeading
                title="New dates are on the way"
                lead="We publish each event as soon as it is confirmed. Message us to hear about upcoming activities, venues and how to take part."
              />
              <WhatsAppButton
                size="lg"
                className="mt-9"
                label="Ask about upcoming events"
                message="Hello Frances, please let me know about your upcoming wellness programmes, events and participation options."
              />
            </div>
            <Photo
              photo={photos.golf}
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="petal aspect-[4/3]"
            />
          </div>
        </section>
      )}

      {pastHighlights.length > 0 && (
        <section className="bg-mist-light py-20 sm:py-28">
          <div className="wrap">
            <SectionHeading title="Moments from previous programmes" />
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {pastHighlights.map((item) => (
                <li key={item.title}>
                  <h3 className="title-md">{item.title}</h3>
                  <p className="mt-2 text-ink-soft">{item.caption}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ConsultationCTA
        heading="Find out what is coming up"
        text="Contact the team to learn about upcoming wellness activities, programme details and ways to take part."
        message="Hello Frances, I am interested in your wellness programmes and upcoming events. Please share more information about participation and fees."
        photo={photos.gathering}
      />
    </>
  );
}
