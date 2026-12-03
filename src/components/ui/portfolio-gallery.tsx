import { useEffect, useState } from "react";
import type { Project } from "../../content/site";

/* Every tile uses the 16:10 desktop capture of the live site. */
function shotSrc(slug: string) {
  return `/media/shots/${slug}-desktop.webp`;
}

interface GalleryItem {
  project: Project;
}

function Tile({ item, onClick }: { item: GalleryItem; onClick: () => void }) {
  const { project } = item;
  return (
    <button type="button" onClick={onClick} aria-label={`View ${project.name}`} className="portfolio-tile lg lg--card">
      <span className="portfolio-tile__img-wrap">
        <img src={shotSrc(project.slug)} alt="" width={1600} height={1000} loading="lazy" decoding="async" className="portfolio-tile__img" />
      </span>
      <span className="portfolio-tile__bar" aria-hidden="true">
        <span className="portfolio-tile__meta">
          <span className="portfolio-tile__cat">{project.category}</span>
          <span className="portfolio-tile__name">{project.name}</span>
        </span>
        <span className="portfolio-tile__play lg lg--pill">
          <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
            <path d="M1 1l10 6-10 6V1z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

function Lightbox({
  item,
  onClose,
}: {
  item: GalleryItem;
  onClose: () => void;
}) {
  const { project } = item;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      className="portfolio-lb"
      onClick={onClose}
    >
      <button type="button" aria-label="Close" className="portfolio-lb__close lg lg--pill" onClick={onClose}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 1l12 12M13 1L1 13" />
        </svg>
      </button>
      <figure className="portfolio-lb__fig" onClick={(e) => e.stopPropagation()}>
        <img
          src={shotSrc(project.slug)}
          alt={project.name}
          className="portfolio-lb__img"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <figcaption className="portfolio-lb__cap">
          <div className="portfolio-lb__info">
            <span className="portfolio-lb__cat eyebrow">{project.category} · {project.sector}</span>
            <h3 className="portfolio-lb__name">{project.name}</h3>
            <p className="portfolio-lb__summary">{project.summary}</p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lg lg--pill portfolio-lb__link"
              >
                Visit site ↗
              </a>
            )}
          </div>
        </figcaption>
      </figure>
    </div>
  );
}

export function PortfolioGallery({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const items: GalleryItem[] = projects.map((project) => ({ project }));

  return (
    <>
      <div className="portfolio-grid">
        {items.map((item) => (
          <Tile key={item.project.slug} item={item} onClick={() => setOpen(item)} />
        ))}
      </div>

      {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
    </>
  );
}
