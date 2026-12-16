import type { Lang } from "./site";

export const routes = {
  home: { fr: "/", en: "/en" },
  about: { fr: "/a-propos", en: "/en/about" },
  contact: { fr: "/contact", en: "/en/contact" },
  privacy: { fr: "/confidentialite", en: "/en/privacy" },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof routes;

/** Same page in the other language, or its home page if the path is unknown. */
export function translatePath(pathname: string, from: Lang): string {
  const to: Lang = from === "fr" ? "en" : "fr";
  const match = Object.values(routes).find((route) => route[from] === pathname);
  return (match ?? routes.home)[to];
}
