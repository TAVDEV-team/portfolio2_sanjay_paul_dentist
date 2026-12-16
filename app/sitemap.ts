import type { MetadataRoute } from "next";
import { services } from "@/app/lib/servicesData";
import { site } from "@/app/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/services", "/contact"];
  const servicePages = services.map((service) => `/services/${service.slug}`);

  return [...pages, ...servicePages].map((path) => ({
    url: new URL(path, site.url).toString(),
  }));
}
