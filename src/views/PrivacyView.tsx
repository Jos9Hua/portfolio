import { Prose } from "@/components/Prose";
import { getContent } from "@/content";
import type { Lang } from "@/lib/site";

export function PrivacyView({ lang }: { lang: Lang }) {
  const { title, updated, sections } = getContent(lang).privacy;
  return (
    <section>
      <div className="wrap">
        <h1 className="page-title">{title}</h1>
        <p>{updated}</p>
        <Prose sections={sections} />
      </div>
    </section>
  );
}
