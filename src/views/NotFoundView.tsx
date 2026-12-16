import Link from "next/link";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import type { Lang } from "@/lib/site";

export function NotFoundView({ lang }: { lang: Lang }) {
  const { title, text, cta } = getContent(lang).notFound;
  return (
    <section className="section page-head">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        <Link className="button" href={routes.home[lang]}>{cta}</Link>
      </div>
    </section>
  );
}
