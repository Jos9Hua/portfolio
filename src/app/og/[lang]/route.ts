import { ogImage } from "@/lib/og-image";

// Social preview images, built once: /og/fr and /og/en.
export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "fr" }, { lang: "en" }];

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return ogImage(lang === "en" ? "en" : "fr");
}
