import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS } from '../animations/easings';
import { CountUpStat } from '../components/CountUpStat';
import { DepthSculptureCanvas } from '../components/DepthSculptureCanvas';
import { EcosystemMarquee } from '../components/EcosystemMarquee';
import { ScrambleText } from '../components/ScrambleText';
import { PROFILE } from '../data/profile';

interface AboutSectionProps {
  accentHex: string;
}

export function AboutSection({ accentHex }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: EASINGS.reveal,
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="about-section">
      <div className="inset-card about-card">
        <div className="about-grid">
          <div className="about-side">
            <p className="mono-label on-card-muted">
              <ScrambleText text="(02) About" />
            </p>

            <div className="about-sculpture">
              <DepthSculptureCanvas
                variant="twisted"
                accentHex={accentHex}
                ariaLabel="Interactive 3D twisted metallic sculpture representing digital depth"
              />
            </div>

            <div className="about-portrait-chip about-reveal">
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name}
                width={52}
                height={52}
                loading="lazy"
                className="about-portrait-chip__img"
              />
              <div>
                <p className="about-portrait-chip__name">{PROFILE.name}</p>
                <p className="about-portrait-chip__role">{PROFILE.shortTitle}</p>
              </div>
            </div>
          </div>

          <div className="about-copy">
            <h2 className="about-headline about-reveal">{PROFILE.aboutHeadline}</h2>
            <p className="about-body about-reveal">{PROFILE.aboutBody}</p>

            <div className="about-divider" aria-hidden="true" />

            <div className="about-ecosystem about-reveal">
              <p className="mono-label on-card-muted">{PROFILE.ecosystemLabel}</p>
              <EcosystemMarquee />
            </div>

            <div className="about-stats-wrap about-reveal">
              <p className="mono-label on-card-muted about-stats-caption">{PROFILE.statsCaption}</p>
              <div className="about-stats">
                {PROFILE.stats.map((stat) => (
                  <CountUpStat
                    key={stat.label}
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    label={stat.label}
                    source={stat.source}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
