export type Lang = "fr" | "en";

/** Change the brand here: header, footer, titles and emails all use it. */
export const siteName: Record<Lang, string> = {
  fr: "Agent IA",
  en: "AI Agent",
};

export const htmlLang: Record<Lang, string> = { fr: "fr-CA", en: "en-CA" };

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/+$/, "");
