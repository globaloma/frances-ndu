import Link from "next/link";
import { Instagram, Linkedin, Facebook } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { primaryNav, serviceLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/** Only accounts with a real link in lib/config.ts are shown. */
export const socials = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: Instagram },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: Linkedin },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: Facebook },
].filter((social) => (social.href as string) !== "#");

const link = "inline-block py-1 text-white/75 transition-colors hover:text-white";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.4fr_1.3fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-white/75">{siteConfig.tagline}</p>
          </div>

          <div>
            <h2 className="font-bold">Explore</h2>
            <ul className="mt-3">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold">Services</h2>
            <ul className="mt-3">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold">Get in touch</h2>
            <ul className="mt-3">
              <li className="py-1 text-white/75">{siteConfig.contact.location}</li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className={`${link} break-words`}>
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className={link}>
                  WhatsApp {siteConfig.contact.phoneDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-navy"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/70">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <Link href="/privacy" className="underline underline-offset-4 hover:text-white">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
