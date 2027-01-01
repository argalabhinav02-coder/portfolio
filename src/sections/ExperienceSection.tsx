import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS } from '../animations/easings';
import { ScrambleText } from '../components/ScrambleText';
import { SplitText } from '../components/SplitText';
import { EXPERIENCE_ITEMS } from '../data/experience';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-row',
        { y: 20, opacity: 0, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: EASINGS.reveal,
          scrollTrigger: {
            trigger: '.exp-list',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="experience-section">
      <div className="section-container">
        <div className="experience-grid">
          <div className="experience-header">
            <p className="mono-label">
              <ScrambleText text="(04) Experience" />
            </p>
            <SplitText text="Turning ideas into impact." as="h2" mode="blur" className="section-heading" />
          </div>

          <div className="exp-list" role="list">
            {EXPERIENCE_ITEMS.map((item) => (
              <div key={item.role} className="exp-row" role="listitem">
                <span className="mono-label exp-row__label">{item.label}</span>
                <div className="exp-row__main">
                  <h3 className="exp-row__role">{item.role}</h3>
                  <ul className="exp-row__details">
                    {item.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <span className="exp-row__org">{item.organization}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
