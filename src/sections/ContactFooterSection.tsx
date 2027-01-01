import { ArrowUp } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS } from '../animations/easings';
import { DepthSculptureCanvas } from '../components/DepthSculptureCanvas';
import { ExtrudedHeading } from '../components/ExtrudedHeading';
import { PillButton } from '../components/PillButton';
import { ScrambleText } from '../components/ScrambleText';
import { SocialIcon } from '../components/SocialIcon';
import { PROFILE } from '../data/profile';
import { useLocalTime } from '../hooks/useLocalTime';

interface ContactFooterSectionProps {
  accentHex: string;
  onNavigateContact: () => void;
  onScrollTop: () => void;
}

export function ContactFooterSection({
  accentHex,
  onNavigateContact,
  onScrollTop,
}: ContactFooterSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gwaliorTime = useLocalTime(PROFILE.timeZone);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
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
    <section ref={sectionRef} id="contact" className="contact-footer-section">
      <div className="inset-card contact-card">
        <div className="contact-top">
          <div className="contact-left">
            <p className="mono-label on-card-muted">
              <ScrambleText text="(05) Contact" />
            </p>
            <h2 className="contact-heading contact-reveal">Have an idea worth building?</h2>
            <p className="contact-subtext contact-reveal">Let&apos;s create something meaningful together.</p>

            <div className="contact-links contact-reveal">
              <a href={`mailto:${PROFILE.email}`} className="contact-email">
                {PROFILE.email.toUpperCase()}
              </a>
              <div className="contact-meta-inline">
                <a href={PROFILE.website} target="_blank" rel="noopener noreferrer" className="contact-meta-link">
                  {PROFILE.websiteLabel}
                </a>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="contact-cta-wrap contact-reveal">
              <PillButton
                label="Let's Connect"
                href="/contact"
                variant="primary"
                icon="arrow-ne"
                onCard
                onClick={onNavigateContact}
              />
            </div>
          </div>

          <div className="contact-right">
            <DepthSculptureCanvas
              variant="torus"
              accentHex={accentHex}
              ariaLabel="Interactive glowing 3D metallic torus sculpture"
            />
          </div>
        </div>

        <footer className="site-footer">
          <div className="footer-meta">
            <div className="footer-meta__copy">
              <span>
                © {currentYear} {PROFILE.name.toUpperCase()}
              </span>
              <span className="footer-meta__sep" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.shortTitle.toUpperCase()}</span>
            </div>

            <div className="footer-meta__clock" aria-label={`Local time in Gwalior: ${gwaliorTime}`}>
              <span className="footer-clock-dot" aria-hidden="true" />
              <span>
                {PROFILE.cityLabel} {gwaliorTime}
              </span>
            </div>

            <div className="footer-meta__socials" aria-label="Verified social links">
              {PROFILE.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={soc.label}
                  title={soc.label}
                >
                  <SocialIcon id={soc.id} />
                </a>
              ))}
            </div>

            <button type="button" onClick={onScrollTop} className="footer-top-btn">
              <span>BACK TO TOP</span>
              <ArrowUp size={13} strokeWidth={2.2} />
            </button>
          </div>

          <div className="footer-wordmark">
            <ExtrudedHeading
              text={PROFILE.wordmark}
              as="div"
              maxFontPx={252}
              minFontPx={36}
              interactive
              fitToWidth
              ariaLabel={PROFILE.name}
            />
          </div>
        </footer>
      </div>
    </section>
  );
}
