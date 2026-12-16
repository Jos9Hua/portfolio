import "@/app/globals.css";
import type { ReactNode } from "react";
import { htmlLang, type Lang } from "@/lib/site";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={htmlLang[lang]} data-scroll-behavior="smooth">
      <body>
        <Header lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
