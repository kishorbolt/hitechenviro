import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { SERVICE_PAGES } from "@/data/servicePages";
import { LOCATION_PAGES } from "@/data/locations";

const LAST_UPDATED = "2027-01-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY.domain;

  const staticRoutes = [
    { route: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { route: "/about", priority: 0.85, changeFrequency: "monthly" as const },
    { route: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { route: "/projects", priority: 0.9, changeFrequency: "monthly" as const },
    { route: "/industries", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/infrastructure", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/gallery", priority: 0.75, changeFrequency: "monthly" as const },
    { route: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: LAST_UPDATED,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_PAGES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const locationEntries: MetadataRoute.Sitemap = LOCATION_PAGES.map((loc) => ({
    url: `${baseUrl}/${loc.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...locationEntries,
    ...projectEntries,
  ];
}
