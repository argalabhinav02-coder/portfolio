import { useEffect, useRef, useState } from 'react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS } from '../animations/easings';
import { ScrambleText } from '../components/ScrambleText';
import { ServiceHoverPreview } from '../components/ServiceHoverPreview';
import { SplitText } from '../components/SplitText';
import { TechOrbitRing } from '../components/TechOrbitRing';
import { SERVICES, TECH_ORBIT_ITEMS } from '../data/services';

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-row',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: EASINGS.reveal,
          scrollTrigger: {
            trigger: '.services-list',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const marqueeItems = [...TECH_ORBIT_ITEMS, ...TECH_ORBIT_ITEMS, ...TECH_ORBIT_ITEMS];

  return (
    <section ref={sectionRef} id="services" className="services-section">
      <div className="section-container">
        <div className="services-header">
          <div className="services-header__left">
            <p className="mono-label">
              <ScrambleText text="(03) Services" />
            </p>
            <SplitText text="How I can help." as="h2" mode="mask" className="section-heading" />
          </div>

          <div className="services-header__right">
            <TechOrbitRing />
          </div>
        </div>

        <div className="services-list" role="list">
          {SERVICES.map((svc, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <div
                key={svc.number}
                role="listitem"
                className={`service-row ${isActive ? 'is-hovered' : ''}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                tabIndex={0}
              >
                <span className="mono-label service-row__num">{svc.number}</span>
                <h3 className="service-row__title">{svc.title}</h3>
                <p className="service-row__desc">{svc.description}</p>

                <div className={`service-row__preview ${isActive ? 'is-visible' : ''}`}>
                  <ServiceHoverPreview index={idx} title={svc.title} image={svc.previewImage} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Continuous seamless technology marquee (verified Viva Technologies stack) */}
        <div className="tech-marquee" aria-label="Technology marquee">
          <div className="tech-marquee__track">
            {marqueeItems.map((item, idx) => (
              <span key={`${item.name}-${idx}`} className="tech-marquee__item" aria-hidden={idx >= TECH_ORBIT_ITEMS.length}>
                <span className="tech-marquee__dot" aria-hidden="true" />
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
