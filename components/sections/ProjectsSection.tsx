import { useRef, useState } from "react";
import { useLang } from "@/components/ui/LanguageProvider";
import { architectureReferences, portfolioCopy } from "@/lib/portfolio";

export default function ProjectsSection({ standalone = false }: { standalone?: boolean }) {
  const { lang } = useLang();
  const t = portfolioCopy[lang];
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = architectureReferences[selected];
  const Heading = standalone ? "h1" : "h2";

  return (
    <section className="portfolio-section" aria-labelledby="reference-title">
      <div className="portfolio-section-intro">
        <Heading id="reference-title">{t.gallery}</Heading>
        <p>{t.galleryNote}</p>
      </div>
      <div className="portfolio-gallery">
        {architectureReferences.map((reference, index) => (
          <figure key={reference.image}>
            <button
              type="button"
              className="portfolio-gallery-image"
              aria-label={t.subjects[index]}
              onClick={() => {
                setSelected(index);
                dialog.current?.showModal();
              }}
            >
              <img src={reference.image} alt="" loading="lazy" />
            </button>
            <figcaption>
              <span className="portfolio-label">{t.places[index]}</span>
              <h3>{t.subjects[index]}</h3>
              <p>{t.notes[index]}</p>
              <a href={reference.source}>{t.photo} · <bdi>{reference.photographer}</bdi></a>
            </figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="portfolio-dialog" aria-labelledby="photo-title">
        <div className="portfolio-dialog-bar">
          <h2 id="photo-title">{t.subjects[selected]}</h2>
          <form method="dialog"><button type="submit">{t.close} <span aria-hidden="true">×</span></button></form>
        </div>
        <img src={active.image} alt={t.subjects[selected]} loading="lazy" />
        <a href={active.source}>{t.photo} · <bdi>{active.photographer}</bdi></a>
      </dialog>
    </section>
  );
}
