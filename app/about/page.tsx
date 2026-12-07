import { Link } from "react-router-dom";
import { useLang } from "@/components/ui/LanguageProvider";
import { portfolioCopy } from "@/lib/portfolio";

export default function AboutPage() {
  const { lang } = useLang();
  const t = portfolioCopy[lang];

  return (
    <main className="portfolio-shell portfolio-section portfolio-about">
      <div>
        <p className="portfolio-label">{t.architect} / {t.location}</p>
        <h1>{t.name}</h1>
        <p>{t.bio}</p>
        <Link className="portfolio-link" to="/services">{t.services} <span aria-hidden="true">↗</span></Link>
      </div>
      <img src="/images/about/amine_mono.png" alt={t.name} />
    </main>
  );
}
