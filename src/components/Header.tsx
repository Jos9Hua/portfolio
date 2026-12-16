import Link from "next/link";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import { siteName, type Lang } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header({ lang }: { lang: Lang }) {
  const { nav } = getContent(lang);
  const home = routes.home[lang];
  return (
    <header>
      <nav className="wrap" aria-label={nav.label}>
        <Link className="brand" href={home}>{siteName[lang]}</Link>
        <div className="nav-links">
          <Link href={`${home}#controle`}>{nav.control}</Link>
          <Link href={`${home}#integrations`}>{nav.integrations}</Link>
          <Link href={`${home}#solutions`}>{nav.solutions}</Link>
          <Link href={routes.about[lang]}>{nav.about}</Link>
          <Link href={routes.contact[lang]}>{nav.contact}</Link>
          <LanguageSwitcher lang={lang} label={nav.switchLabel} />
        </div>
      </nav>
    </header>
  );
}
