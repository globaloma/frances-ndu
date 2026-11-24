import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { Instagram, Linkedin, Facebook, Youtube } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Frances Ndu. Book a consultation on WhatsApp or send an enquiry.",
};

const socials = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: Instagram },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: Linkedin },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: Facebook },
  { label: "YouTube", href: siteConfig.social.youtube, Icon: Youtube },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation."
        lead="Whether you are curious about a service, a programme or membership, the door is open. There is no pressure here, only a warm welcome."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left: contact methods */}
          <div className="flex flex-col gap-6">
            {/* WhatsApp card */}
            <Reveal>
              <div className="relative overflow-hidden bg-navy-900 p-9 text-ivory grain">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-2xl" />
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-gold-300">
                  <MessageCircle className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h2 className="mt-6 font-serif text-2xl text-ivory">Book a Consultation</h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ivory/70">
                  The quickest way to reach us. Send a message on WhatsApp and we will
                  reply personally to arrange a time.
                </p>
                <div className="mt-7">
                  <WhatsAppButton variant="gold" size="lg" />
                </div>
              </div>
            </Reveal>

            {/* Details */}
            <Reveal delay={0.08}>
              <div className="border border-navy-900/10 bg-cream p-9">
                <h3 className="font-serif text-xl text-navy-900">Other ways to reach us</h3>
                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 flex-none text-gold-600" strokeWidth={1.5} />
                    <div>
                      <span className="block text-[0.7rem] uppercase tracking-[0.16em] text-charcoal-soft/70">
                        Email
                      </span>
                      <a href={`mailto:${siteConfig.contact.email}`} className="text-charcoal transition-colors hover:text-gold-600">
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 flex-none text-gold-600" strokeWidth={1.5} />
                    <div>
                      <span className="block text-[0.7rem] uppercase tracking-[0.16em] text-charcoal-soft/70">
                        Location
                      </span>
                      <span className="text-charcoal">{siteConfig.contact.location}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 flex-none text-gold-600" strokeWidth={1.5} />
                    <div>
                      <span className="block text-[0.7rem] uppercase tracking-[0.16em] text-charcoal-soft/70">
                        Hours
                      </span>
                      <span className="text-charcoal">Monday to Friday, by appointment</span>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 border-t border-navy-900/10 pt-6">
                  <span className="block text-[0.7rem] uppercase tracking-[0.16em] text-charcoal-soft/70">
                    Follow along
                  </span>
                  <div className="mt-4 flex gap-3">
                    {socials.map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center border border-navy-900/15 text-navy-900 transition-all duration-300 hover:border-navy-900 hover:bg-navy-900 hover:text-gold-300"
                      >
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                      </a>
                    ))}
                  </div>
                  <p className="mt-5 text-xs italic text-charcoal-soft/60">
                    Contact details above are placeholders. Replace them with real
                    information when available.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <div className="border border-navy-900/10 bg-white p-8 sm:p-10">
              <h2 className="font-serif text-3xl text-navy-900">Send an enquiry</h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-charcoal-soft">
                Tell us a little about what you are looking for and we will be in touch.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
