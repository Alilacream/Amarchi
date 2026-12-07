import { Link, NavLink } from "react-router-dom";
import { useLang } from "./LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import { portfolioCopy } from "@/lib/portfolio";

export default function Header() {
  const { lang, t } = useLang();
  const copy = portfolioCopy[lang];

  return (
    <header className="portfolio-header">
      <div className="portfolio-shell portfolio-header-inner">
        <Link className="portfolio-wordmark" to="/">{copy.name}</Link>
        <nav aria-label={t.nav.home} className="portfolio-nav">
          <NavLink to="/projects">{copy.work}</NavLink>
          <NavLink to="/about">{copy.profile}</NavLink>
          <NavLink to="/services">{t.nav.services}</NavLink>
          <NavLink to="/contact">{copy.contact}</NavLink>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
