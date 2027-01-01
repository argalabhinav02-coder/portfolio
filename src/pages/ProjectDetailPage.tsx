import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS } from '../animations/easings';
import { ExtrudedHeading } from '../components/ExtrudedHeading';
import { PillButton } from '../components/PillButton';
import { ScrambleText } from '../components/ScrambleText';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ContactFooterSection } from '../sections/ContactFooterSection';

interface ProjectDetailPageProps {
  project: ProjectItem;
  accentHex: string;
  onBackHome: () => void;
  onOpenProject: (slug: string) => void;
  onNavigateContact: () => void;
  onScrollTop: () => void;
}

export function ProjectDetailPage({
  project,
  accentHex,
  onBackHome,
  onOpenProject,
  onNavigateContact,
  onScrollTop,
}: ProjectDetailPageProps) {
  const pageRef = useRef<HTMLElement>(null);
  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.case-reveal',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, ease: EASINGS.reveal }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <main ref={pageRef} className="case-page">
      <div className="section-container case-hero">
        <button type="button" onClick={onBackHome} className="case-back-link case-reveal">
          <ArrowLeft size={14} />
          <span className="mono-label">All work</span>
        </button>

        <div className="case-title-wrap case-reveal">
          <ExtrudedHeading
            text={project.displayTitle}
            as="h1"
            maxFontPx={164}
            minFontPx={38}
            interactive
            fitToWidth
            ariaLabel={project.title}
          />
        </div>

        <div className="case-meta-grid case-reveal">
          <div className="case-meta-cell">
            <p className="mono-label">Initiative</p>
            <p className="case-meta-val">
              <ScrambleText text={project.organization} />
            </p>
          </div>
          <div className="case-meta-cell">
            <p className="mono-label">Status</p>
            <p className="case-meta-val">
              <ScrambleText text={project.year} />
            </p>
          </div>
          <div className="case-meta-cell">
            <p className="mono-label">Scope</p>
            <p className="case-meta-val">
              <ScrambleText text={project.scope} />
            </p>
          </div>
        </div>

        <div className="case-cover case-reveal">
          <img
            src={project.coverImage}
            alt={`${project.title} showcase mockup`}
            className="case-cover__img"
            width={1200}
            height={800}
          />
        </div>

        <div className="case-article">
          <aside className="case-aside case-reveal">
            <p className="mono-label">Overview</p>
            <p className="body-copy case-overview-text">{project.overview}</p>

            <div className="case-live-cta">
              <PillButton label={project.liveLabel} href={project.liveUrl} variant="primary" icon="arrow-ne" external />
            </div>

            {project.additionalLinks.length > 0 && (
              <div className="case-related-links">
                <p className="mono-label">Verified Portals</p>
                <ul>
                  {project.additionalLinks.map((lnk) => (
                    <li key={lnk.url}>
                      <a href={lnk.url} target="_blank" rel="noopener noreferrer" className="case-portal-link">
                        <span>{lnk.label}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          <article className="case-body case-reveal">
            <h2 className="case-brief-heading">{project.briefHeading}</h2>
            <h3 className="case-brief-subheading">{project.briefSubheading}</h3>
            {project.briefParagraphs.map((para) => (
              <p key={para.slice(0, 24)} className="case-body-para">
                {para}
              </p>
            ))}

            <ul className="case-highlights">
              {project.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} className="case-highlight-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="case-gallery">
              {project.detailImages.map((imgSrc, idx) => (
                <figure key={imgSrc} className="case-gallery__item">
                  <img
                    src={imgSrc}
                    alt={`${project.title} live interface capture ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
          </article>
        </div>

        <button
          type="button"
          className="case-next-block case-reveal"
          onClick={() => onOpenProject(nextProject.slug)}
        >
          <div>
            <p className="mono-label">Next project</p>
            <p className="case-next-title">{nextProject.displayTitle}</p>
          </div>
          <span className="case-next-arrow" aria-hidden="true">
            <ArrowRight size={22} />
          </span>
        </button>
      </div>

      <ContactFooterSection
        accentHex={accentHex}
        onNavigateContact={onNavigateContact}
        onScrollTop={onScrollTop}
      />
    </main>
  );
}
