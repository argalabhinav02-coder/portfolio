import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS } from '../animations/easings';
import { DepthSculptureCanvas } from '../components/DepthSculptureCanvas';
import { SocialIcon } from '../components/SocialIcon';
import { PROFILE } from '../data/profile';

interface ContactPageProps {
  accentHex: string;
  onBackHome: () => void;
}

export function ContactPage({ accentHex, onBackHome }: ContactPageProps) {
  const pageRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState('Website & Digital Experience');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cp-reveal',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, ease: EASINGS.reveal }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry: ${topic} — ${name || 'New Contact'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || 'N/A'}\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main ref={pageRef} className="contact-page">
      <div className="section-container contact-page__inner">
        <button type="button" onClick={onBackHome} className="case-back-link cp-reveal">
          <ArrowLeft size={14} />
          <span className="mono-label">Back home</span>
        </button>

        <div className="cp-hero cp-reveal">
          <div>
            <p className="mono-label">Contact</p>
            <h1 className="cp-title">Let&apos;s build something meaningful</h1>
            <p className="body-copy cp-sub">
              Reach out for technology collaborations, digital solutions, educational platforms, or inquiries about Viva
              Technologies. Prefer direct email? Write to{' '}
              <a href={`mailto:${PROFILE.email}`} className="cp-inline-link">
                {PROFILE.email}
              </a>
              .
            </p>
          </div>

          <div className="cp-sculpture">
            <DepthSculptureCanvas
              key="contact-page-torus"
              variant="torus"
              accentHex={accentHex}
              ariaLabel="Glowing metallic torus sculpture"
            />
          </div>
        </div>

        <div className="cp-info-list cp-reveal">
          <div className="cp-info-row">
            <span className="mono-label">Email</span>
            <a href={`mailto:${PROFILE.email}`} className="cp-info-val">
              {PROFILE.email.toUpperCase()}
            </a>
          </div>
          <div className="cp-info-row">
            <span className="mono-label">Website</span>
            <a href={PROFILE.website} target="_blank" rel="noopener noreferrer" className="cp-info-val cp-info-val--link">
              <span>VIVA24.IN</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="cp-info-row">
            <span className="mono-label">Based in</span>
            <span className="cp-info-val">{PROFILE.location.toUpperCase()}</span>
          </div>
          <div className="cp-info-row">
            <span className="mono-label">Elsewhere</span>
            <div className="cp-socials">
              {PROFILE.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-social-btn"
                  aria-label={soc.label}
                  title={soc.label}
                >
                  <SocialIcon id={soc.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <form className="cp-form cp-reveal" onSubmit={handleSubmit}>
          <div className="cp-form-grid">
            <label className="cp-field">
              <span className="mono-label">Name</span>
              <input
                type="text"
                required
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="cp-field">
              <span className="mono-label">Email</span>
              <input
                type="email"
                required
                placeholder="you@organization.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="cp-field">
              <span className="mono-label">Organization (optional)</span>
              <input
                type="text"
                placeholder="Company or institution name"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
              />
            </label>

            <label className="cp-field">
              <span className="mono-label">Inquiry Type</span>
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="Website & Digital Experience">Website &amp; Digital Experience</option>
                <option value="Software & Business Solution">Software &amp; Business Solution</option>
                <option value="Educational Technology">Educational Technology</option>
                <option value="Digital Transformation">Digital Transformation</option>
                <option value="Speaking / Leadership Collaboration">Speaking / Leadership Collaboration</option>
              </select>
            </label>
          </div>

          <label className="cp-field">
            <span className="mono-label">Message</span>
            <textarea
              required
              rows={5}
              placeholder="Tell us about your idea, institution, or digital initiative..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>

          <div className="cp-submit-row">
            <button type="submit" className="pill-btn pill-btn--primary">
              <span className="pill-btn__label">Send message</span>
              <span className="pill-btn__badge" aria-hidden="true">
                <ArrowUpRight size={13} strokeWidth={2.3} />
              </span>
            </button>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--secondary"
            >
              <span className="pill-btn__label">WhatsApp Direct</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {submitted && (
            <div className="cp-confirmation" role="status">
              <Check size={16} />
              <span>
                Your email client has been opened to send your message to <strong>{PROFILE.email}</strong>.
              </span>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
