import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS } from '../animations/easings';
import { ExtrudedHeading } from '../components/ExtrudedHeading';
import { HeroPortrait } from '../components/HeroPortrait';
import { PillButton } from '../components/PillButton';
import { PROFILE } from '../data/profile';

interface HeroSectionProps {
  onExploreWork: () => void;
  onConnect: () => void;
}

export function HeroSection({ onExploreWork, onConnect }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASINGS.smooth } });
      tl.fromTo('.hero-portrait-btn', { scale: 0.88, y: 14, opacity: 0.6 }, { scale: 1, y: 0, opacity: 1, duration: 0.72 })
        .fromTo('.hero-wordmark', { y: 24, opacity: 0.85 }, { y: 0, opacity: 1, duration: 0.78 }, '-=0.5')
        .fromTo('.hero-subtitle', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.45')
        .fromTo('.hero-ctas', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, '-=0.38');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="top" className="hero-section">
      <div className="hero-section__inner">
        <HeroPortrait />

        <div className="hero-wordmark">
          <ExtrudedHeading
            text={PROFILE.wordmark}
            as="h1"
            maxFontPx={248}
            minFontPx={40}
            interactive
            magnify
            fitToWidth
            ariaLabel={`${PROFILE.name} — ${PROFILE.title}`}
          />
        </div>

        <p className="hero-subtitle">{PROFILE.heroDescription}</p>

        <div className="hero-ctas">
          <PillButton label="Explore My Work" href="#work" variant="primary" icon="arrow-ne" onClick={onExploreWork} />
          <PillButton label="Let's Connect" href="/contact" variant="secondary" icon="arrow-down" onClick={onConnect} />
        </div>
      </div>
    </section>
  );
}
