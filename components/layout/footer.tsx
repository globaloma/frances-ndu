import Link from "next/link";
import { Instagram, Linkedin, Facebook, Youtube, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { primaryNav, serviceLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const socials = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: Instagram },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: Linkedin },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: Facebook },
  { label: "YouTube", href: siteConfig.social.youtube, Icon: Youtube },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-ivory grain">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo tone="gold" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
              {siteConfig.description}
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold-300 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy-900"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-gold-300">Explore</h3>
            <ul className="mt-6 space-y-3">
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-gold-300">Services</h3>
            <ul className="mt-6 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-gold-300">Get in touch</h3>
            <ul className="mt-6 space-y-4 text-sm text-ivory/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold-300" strokeWidth={1.5} />
                <span>{siteConfig.contact.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-none text-gold-300" strokeWidth={1.5} />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-gold-300"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[0.72rem] uppercase tracking-[0.18em] text-gold-300 transition-colors hover:border-gold"
            >
              Book a Consultation
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gold/12 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs tracking-wide text-ivory/45">
            {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-ivory/45">
            <Link href="/contact" className="transition-colors hover:text-gold-300">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-gold-300">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
