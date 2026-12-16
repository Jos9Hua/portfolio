import type { Metadata } from "next";
import { getContent } from "@/content";
import { routes, type PageKey } from "./routes";
import { siteName, siteUrl, type Lang } from "./site";

export function layoutMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: { default: siteName[lang], template: `%s — ${siteName[lang]}` },
    icons: { icon: "/icon.svg" },
  };
}

export function pageMetadata(page: PageKey, lang: Lang): Metadata {
  const { title, description } = getContent(lang).meta[page];
  const url = routes[page][lang];
  const fullTitle =
    page === "home" ? `${siteName[lang]} — ${title}` : `${title} — ${siteName[lang]}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      languages: {
        "fr-CA": routes[page].fr,
        "en-CA": routes[page].en,
        "x-default": routes[page].fr,
      },
    },
    openGraph: {
      type: "website",
      siteName: siteName[lang],
      title: fullTitle,
      description,
      url,
      locale: lang === "fr" ? "fr_CA" : "en_CA",
      images: [{ url: `/og/${lang}`, width: 1200, height: 630, alt: siteName[lang] }],
    },
    twitter: { card: "summary_large_image" },
  };
}
