import { Link } from "react-router-dom";
import { useLang } from "@/components/ui/LanguageProvider";
import { portfolioCopy } from "@/lib/portfolio";

const serviceKeys = ["architecture", "interior", "urban", "3d"] as const;

export default function ServicesPage() {
  const { lang, t } = useLang();
  const copy = portfolioCopy[lang];

  return (
    <main className="portfolio-shell portfolio-section">
      <div className="portfolio-section-intro">
        <h1>{t.nav.services}</h1>
        <p>{t.services.intro}</p>
      </div>
      <div className="portfolio-services">
        {serviceKeys.map((key) => {
          const service = t.services.serviceList[key];
          return (
            <section key={key}>
              <h2>{service.title}</h2>
              <p>{service.desc}</p>
              <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          );
        })}
      </div>
      <Link className="portfolio-link" to="/contact">{copy.contact} <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
