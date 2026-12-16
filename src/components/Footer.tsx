import Link from "next/link";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import { siteName, type Lang } from "@/lib/site";

export function Footer({ lang }: { lang: Lang }) {
  const { nav } = getContent(lang);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {siteName[lang]}</span>
        <nav aria-label={nav.footerLabel}>
          <ul>
            <li><Link href={routes.contact[lang]}>{nav.contact}</Link></li>
            <li><Link href={routes.privacy[lang]}>{nav.privacy}</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
