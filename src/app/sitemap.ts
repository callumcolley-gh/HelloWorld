import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { siteOrigin } from "@/lib/metadata";

const publicPaths = ["/", "/work", "/services", "/about", "/contact"];

/** Public URLs for crawlers. Case studies stay out until the work is real. */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  const paths = site.workLive
    ? [...publicPaths, ...projects.map((project) => `/work/${project.slug}`)]
    : publicPaths;

  return paths.map((path) => ({
    url: new URL(path, origin).toString(),
  }));
}
