import { Link } from "react-router-dom";
import { useLang } from "./LanguageProvider";
import { portfolioCopy } from "@/lib/portfolio";

export default function Footer() {
  const { lang } = useLang();
  const t = portfolioCopy[lang];

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-shell portfolio-footer-inner">
        <div>
          <p className="portfolio-label">{t.architect} / {t.location}</p>
          <Link className="portfolio-footer-name" to="/">{t.name}</Link>
          <p>AM Archi Vision</p>
        </div>
        <Link className="portfolio-link" to="/contact">{t.contact} <span aria-hidden="true">↗</span></Link>
      </div>
    </footer>
  );
}
