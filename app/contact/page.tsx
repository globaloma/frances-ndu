import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { socials } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Frances Ndu. Book a consultation on WhatsApp or send an enquiry.",
};

export default function ContactPage() {
  return (
    <section className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[0.85fr_1.15fr]">
      <div className="bg-navy px-5 py-14 text-white sm:px-8 sm:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
        <h1 className="title-xl lg:text-[clamp(2.6rem,4.8vw,4.6rem)]">
          Let&apos;s start a conversation
        </h1>
        <p className="mt-6 max-w-md text-lg">
          The quickest way to reach us is WhatsApp. Send a message and we will reply
          personally to arrange a time.
        </p>
        <WhatsAppButton size="lg" className="mt-8" />

        <dl className="mt-14 space-y-6 text-lg">
          <div>
            <dt className="font-bold">Email</dt>
            <dd>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="break-words underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-bold">Location</dt>
            <dd>{siteConfig.contact.location}</dd>
          </div>
          <div>
            <dt className="font-bold">Hours</dt>
            <dd>Monday to Friday, by appointment</dd>
          </div>
          <div>
            <dt className="font-bold">Follow along</dt>
            <dd className="mt-2 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy transition-colors hover:bg-mist"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>

      <div className="px-5 py-14 sm:px-8 sm:py-20 lg:px-20">
        <div className="max-w-2xl">
          <h2 className="title-lg">Send an enquiry</h2>
          <p className="mb-9 mt-3 text-lg text-ink-soft">
            Tell us a little about what you are looking for and we will be in touch.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
