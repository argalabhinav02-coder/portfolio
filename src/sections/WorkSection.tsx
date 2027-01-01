import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS, TIMINGS } from '../animations/easings';
import { ScrambleText } from '../components/ScrambleText';
import { SplitText } from '../components/SplitText';
import { PROJECTS } from '../data/projects';

interface WorkSectionProps {
  onOpenProject: (slug: string) => void;
}

export function WorkSection({ onOpenProject }: WorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.work-card');
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 42, opacity: 0, rotateX: 6 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: TIMINGS.cardDuration,
            delay: (idx % 2) * 0.1,
            ease: EASINGS.reveal,
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );

        const img = card.querySelector('.work-card__img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.06 },
            {
              scale: 1,
              duration: 1.1,
              ease: EASINGS.smooth,
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="work-section">
      <div className="section-container">
        <div className="work-header">
          <div className="work-header__left">
            <p className="mono-label">
              <ScrambleText text="(01) Selected Work" />
            </p>
            <SplitText text="Building technology with purpose." as="h2" mode="mask" className="section-heading" />
          </div>
          <p className="body-copy work-header__desc">
            A selection of digital initiatives across education, business management, web development and technology
            innovation at Viva Technologies.
          </p>
        </div>

        <div className="work-divider" aria-hidden="true" />

        <div className="work-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="work-card">
              <a
                href={`/work/${project.slug}`}
                className="work-card__link"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(project.slug);
                }}
              >
                <div className="work-card__media">
                  <img
                    src={project.coverImage}
                    alt={`${project.title} — real screenshot mockup of a Viva Technologies initiative`}
                    className="work-card__img"
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="work-card__overlay-badge" aria-hidden="true">
                    <span>Case study</span>
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                <div className="work-card__meta">
                  <div className="work-card__title-row">
                    <h3 className="work-card__title">{project.displayTitle}</h3>
                    <span className="mono-label work-card__year">
                      <ScrambleText text={project.year} />
                    </span>
                  </div>
                  <p className="work-card__summary">{project.summary}</p>
                  <p className="mono-label work-card__category">
                    <ScrambleText text={project.category} durationMs={720} />
                  </p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
