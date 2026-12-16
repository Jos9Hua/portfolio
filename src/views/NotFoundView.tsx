import Link from "next/link";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import type { Lang } from "@/lib/site";

export function NotFoundView({ lang }: { lang: Lang }) {
  const { title, text, cta } = getContent(lang).notFound;
  return (
    <section>
      <div className="wrap">
        <h1 className="page-title">{title}</h1>
        <p className="intro">{text}</p>
        <Link className="button" href={routes.home[lang]}>{cta}</Link>
      </div>
    </section>
  );
}
