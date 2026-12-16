import { ContactForm } from "@/components/ContactForm";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import type { Lang } from "@/lib/site";

export function ContactView({ lang }: { lang: Lang }) {
  const { title, intro, form } = getContent(lang).contact;
  return (
    <section className="section contact-page">
      <div className="wrap split">
        <div className="page-head">
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
        </div>
        <ContactForm lang={lang} copy={form} privacyHref={routes.privacy[lang]} />
      </div>
    </section>
  );
}
