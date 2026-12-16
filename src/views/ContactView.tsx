import { ContactForm } from "@/components/ContactForm";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import type { Lang } from "@/lib/site";

export function ContactView({ lang }: { lang: Lang }) {
  const { title, intro, form } = getContent(lang).contact;
  return (
    <section>
      <div className="wrap">
        <h1 className="page-title">{title}</h1>
        <p className="intro">{intro}</p>
        <ContactForm lang={lang} copy={form} privacyHref={routes.privacy[lang]} />
      </div>
    </section>
  );
}
