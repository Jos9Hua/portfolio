import Link from "next/link";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import { siteName, type Lang } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export function Header({ lang }: { lang: Lang }) {
  const { nav } = getContent(lang);
  const home = routes.home[lang];
  const links = [
    { href: `${home}#controle`, label: nav.control },
    { href: `${home}#integrations`, label: nav.tools },
    { href: `${home}#solutions`, label: nav.solutions },
    { href: routes.about[lang], label: nav.about },
    { href: routes.contact[lang], label: nav.contact, className: "nav-contact" },
  ];
  return (
    <header className="site-header">
      <nav className="wrap" aria-label={nav.label}>
        <Link className="brand" href={home}>{siteName[lang]}</Link>
        <LanguageSwitcher lang={lang} label={nav.switchLabel} />
        <MobileMenu label={nav.menu} links={links} />
      </nav>
    </header>
  );
}
