import Link from "next/link";
import { Prose } from "@/components/Prose";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import type { Lang } from "@/lib/site";

export function AboutView({ lang }: { lang: Lang }) {
  const { title, intro, sections, cta } = getContent(lang).about;
  return (
    <section>
      <div className="wrap">
        <h1 className="page-title">{title}</h1>
        <p className="intro">{intro}</p>
        <Prose sections={sections} />
        <Link className="button" href={routes.contact[lang]}>{cta}</Link>
      </div>
    </section>
  );
}
