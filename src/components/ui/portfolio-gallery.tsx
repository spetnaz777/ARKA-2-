import { useEffect, useState } from "react";
import type { Project } from "../../content/site";

/* Slug → screenshot path helpers */
function shotSrc(slug: string, variant: "desktop" | "mobile" | "tall" = "desktop") {
  return `/media/shots/${slug}-${variant}.jpg`;
}

interface GalleryItem {
  project: Project;
  variant: "desktop" | "tall" | "mobile";
}

function buildItems(projects: Project[]): GalleryItem[] {
  /* Alternate tile shapes: desktop, tall, desktop, tall, desktop, mobile… */
  return projects.map((project, i) => ({
    project,
    variant: i % 3 === 1 ? "tall" : i % 3 === 2 ? "mobile" : "desktop",
  }));
}

function Tile({ item, onClick }: { item: GalleryItem; onClick: () => void }) {
  const { project, variant } = item;
  const src = shotSrc(project.slug, variant);
  const tall = variant === "tall" || variant === "mobile";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${project.name}`}
      className="portfolio-tile"
      data-tall={tall ? "true" : undefined}
    >
      <div className="portfolio-tile__img-wrap">
        <img
          src={src}
          alt={project.name}
          loading="lazy"
          decoding="async"
          className="portfolio-tile__img"
          onError={(e) => {
            /* fallback to desktop shot if variant 404s */
            const img = e.currentTarget;
            if (img.src !== location.origin + shotSrc(project.slug, "desktop")) {
              img.src = shotSrc(project.slug, "desktop");
            }
          }}
        />
      </div>
      <span className="portfolio-tile__overlay" aria-hidden="true">
        <span className="portfolio-tile__meta">
          <span className="portfolio-tile__cat">{project.category}</span>
          <span className="portfolio-tile__name">{project.name}</span>
        </span>
        <span className="portfolio-tile__play">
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
      <button type="button" aria-label="Close" className="portfolio-lb__close" onClick={onClose}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 1l12 12M13 1L1 13" />
        </svg>
      </button>
      <figure className="portfolio-lb__fig" onClick={(e) => e.stopPropagation()}>
        <img
          src={shotSrc(project.slug, "desktop")}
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
                className="pill glass glass--pill glass--dark portfolio-lb__link"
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
  const items = buildItems(projects);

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
