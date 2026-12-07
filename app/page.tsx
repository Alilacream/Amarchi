import { Link } from "react-router-dom";
import ProjectsSection from "@/components/sections/ProjectsSection";
import { useLang } from "@/components/ui/LanguageProvider";
import { architectureReferences, portfolioCopy } from "@/lib/portfolio";

export default function Home() {
  const { lang } = useLang();
  const t = portfolioCopy[lang];
  const hero = architectureReferences[0];

  return (
    <main className="portfolio-shell">
      <section className="portfolio-hero" aria-labelledby="portfolio-title">
        <p className="portfolio-label">{t.architect} <span aria-hidden="true">/</span> {t.location}</p>
        <h1 id="portfolio-title">{t.name}</h1>
        <div className="portfolio-hero-line">
          <p>{t.heroLine}</p>
          <Link className="portfolio-link" to="/projects">{t.browse} <span aria-hidden="true">↗</span></Link>
        </div>
        <figure>
          <img className="portfolio-cover" src={hero.image} alt={t.subjects[0]} fetchPriority="high" />
          <figcaption className="portfolio-cover-caption">
            <span>{t.subjects[0]} · {t.reference}</span>
            <a href={hero.source}><bdi>{hero.photographer}</bdi></a>
          </figcaption>
        </figure>
      </section>
      <ProjectsSection />
      <section className="portfolio-section portfolio-section-intro portfolio-profile-preview">
        <h2>{t.profileTitle}</h2>
        <div><p>{t.bio}</p><Link className="portfolio-link" to="/about">{t.profile} <span aria-hidden="true">↗</span></Link></div>
      </section>
    </main>
  );
}
