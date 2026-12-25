import { photos } from "@/data/images";
import { services, type Service } from "@/data/services";
import { siteConfig } from "./config";

/**
 * Facts about the business in the format search engines read (schema.org).
 * Everything here must also be true and visible on the website.
 */

const { url, name, contact, social } = siteConfig;
const businessId = `${url}/#business`;
const personId = `${url}/#frances`;
const websiteId = `${url}/#website`;
const [city] = contact.location.split(",");

/** On every page: the business, Frances and the website, linked together. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name,
      url,
      description: siteConfig.description,
      slogan: siteConfig.tagline,
      logo: `${url}/images/logo/logo-square.png`,
      image: `${url}${photos.frances.src}`,
      email: contact.email,
      telephone: `+${contact.whatsappNumber}`,
      address: { "@type": "PostalAddress", addressLocality: city, addressCountry: "NG" },
      areaServed: { "@type": "Country", name: "Nigeria" },
      founder: { "@id": personId },
      sameAs: [social.instagram],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            url: `${url}/services/${service.slug}`,
          },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: siteConfig.shortName,
      jobTitle: "Founder",
      url: `${url}/about`,
      image: `${url}${photos.frances.src}`,
      worksFor: { "@id": businessId },
      knowsAbout: [
        "Personal development",
        "Leadership training",
        "Soft skills training",
        "Coaching",
        "Women's wellness",
        "Financial empowerment",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url,
      name,
      alternateName: siteConfig.shortName,
      publisher: { "@id": businessId },
      inLanguage: "en",
    },
  ],
};

/** On each service page: the service and its place in the site. */
export function serviceGraph(service: Service) {
  const pageUrl = `${url}/services/${service.slug}`;
  const crumbs = [
    { name: "Home", item: url },
    { name: "Services", item: `${url}/services` },
    { name: service.title, item: pageUrl },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.intro,
        url: pageUrl,
        provider: { "@id": businessId },
        areaServed: { "@type": "Country", name: "Nigeria" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, i) => ({
          "@type": "ListItem",
          position: i + 1,
          ...crumb,
        })),
      },
    ],
  };
}
