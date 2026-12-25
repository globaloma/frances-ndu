import { Hero } from "@/components/sections/hero";
import { IntroSection } from "@/components/sections/intro-section";
import { ServicesSection } from "@/components/sections/services-section";
import { AboutPreview } from "@/components/sections/about-preview";
import { ValuesSection } from "@/components/sections/values-section";
import { OrganisationsSection } from "@/components/sections/organisation-section";
import { ProgrammesSection } from "@/components/sections/programmes-section";
import { VideoSection } from "@/components/sections/video-section";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { NewsletterSection } from "@/components/sections/newsletter-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ServicesSection />
      <AboutPreview />
      <ValuesSection />
      <OrganisationsSection />
      <ProgrammesSection />
      <VideoSection />
      <ConsultationCTA />
      <NewsletterSection />
    </>
  );
}
