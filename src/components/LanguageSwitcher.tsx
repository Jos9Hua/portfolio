"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { translatePath } from "@/lib/routes";
import { htmlLang, type Lang } from "@/lib/site";

export function LanguageSwitcher({ lang, label }: { lang: Lang; label: string }) {
  const target = htmlLang[lang === "fr" ? "en" : "fr"];
  return (
    <Link
      className="lang-switch"
      href={translatePath(usePathname(), lang)}
      hrefLang={target}
      lang={target}
    >
      {label}
    </Link>
  );
}
