import { useLang } from "@/components/ui/LanguageProvider";
import { portfolioCopy } from "@/lib/portfolio";

export default function ContactPage() {
  const { lang } = useLang();
  const t = portfolioCopy[lang];

  return (
    <main className="portfolio-shell portfolio-section portfolio-contact">
      <p className="portfolio-label">{t.contact} / {t.location}</p>
      <h1>{t.contactTitle}</h1>
      <p>{t.contactBody}</p>
      <div className="portfolio-contact-links">
        <a className="portfolio-link" href="mailto:Amarchi01@gmail.com">{t.email} <span aria-hidden="true">↗</span></a>
        <a className="portfolio-link" href="tel:+212660364728"><bdi>+212 660 364 728</bdi></a>
      </div>
    </main>
  );
}
