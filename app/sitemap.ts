import type { MetadataRoute } from "next";
import { primaryNav, serviceLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/config";

/** Served at /sitemap.xml. New pages in data/navigation.ts are added by themselves. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...primaryNav, ...serviceLinks].map((link) => link.href);
  return [...paths, "/privacy"].map((path) => ({
    url: path === "/" ? siteConfig.url : `${siteConfig.url}${path}`,
  }));
}
