import { Prose, sectionId } from "@/components/Prose";
import { getContent } from "@/content";
import type { Lang } from "@/lib/site";

export function PrivacyView({ lang }: { lang: Lang }) {
  const { title, toc, updated, sections } = getContent(lang).privacy;
  return (
    <section className="section page-head">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="updated">{updated}</p>
        <nav className="toc" aria-labelledby="toc-title">
          <p className="label" id="toc-title">{toc}</p>
          <ul>
            {sections.map((section, index) => (
              <li key={section.title}><a href={`#${sectionId(index)}`}>{section.title}</a></li>
            ))}
          </ul>
        </nav>
        <Prose sections={sections} />
      </div>
    </section>
  );
}
