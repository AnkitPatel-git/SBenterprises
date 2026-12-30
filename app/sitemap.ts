import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about/", "/services/", "/contact/"];

  return [
    ...routes.map((route) => ({
      url: `${site.url}${route === "/" ? "/" : route}`,
      lastModified: new Date(),
    })),
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}/`,
      lastModified: new Date(),
    })),
  ];
}
