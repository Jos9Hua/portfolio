import "@/app/globals.css";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { htmlLang, type Lang } from "@/lib/site";
import { Footer } from "./Footer";
import { Header } from "./Header";

// The width axis gives wide headlines and narrow form labels from one family.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export function SiteLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={htmlLang[lang]} className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <Header lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
