import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).flatMap(({ fr, en }) => {
    const languages = { "fr-CA": siteUrl + fr, "en-CA": siteUrl + en };
    return [fr, en].map((path) => ({ url: siteUrl + path, alternates: { languages } }));
  });
}
