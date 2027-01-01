import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import type { ThemeMode } from '../hooks/useTheme';
import { PillButton } from './PillButton';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateContact: () => void;
  currentPath: string;
}

const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onNavigateHome,
  onNavigateContact,
  currentPath,
}: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (drawerOpen) {
        setHidden(false);
        lastY = y;
        return;
      }
      if (y > 140 && y > lastY + 4) {
        setHidden(true);
      } else if (y < lastY - 4 || y <= 80) {
        setHidden(false);
      }
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [drawerOpen]);

  const handleNavClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigateHome(sectionId);
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigateHome();
  };

  return (
    <header
      className={`site-nav ${hidden ? 'is-hidden' : ''} ${scrolled ? 'is-scrolled' : ''} ${drawerOpen ? 'is-open' : ''}`}
    >
      <div className="site-nav__inner">
        <a href="/" onClick={handleBrandClick} className="site-nav__brand" aria-label={`${PROFILE.name} — Home`}>
          <span className="site-nav__sphere" aria-hidden="true" />
          <span className="site-nav__wordmark">{PROFILE.name}</span>
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              className="site-nav__link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-nav__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Moon size={16} strokeWidth={1.8} /> : <Sun size={16} strokeWidth={1.8} />}
          </button>

          <PillButton
            label="Let's Talk"
            href="/contact"
            variant="ghost-dot"
            className="site-nav__cta-desktop"
            onClick={() => {
              setDrawerOpen(false);
              onNavigateContact();
            }}
          />

          <button
            type="button"
            className={`mobile-menu-btn ${drawerOpen ? 'is-open' : ''}`}
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Expandable mobile drawer matching reference height/stack */}
      <div className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="mobile-drawer__inner">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              tabIndex={drawerOpen ? 0 : -1}
              className="mobile-drawer__link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/contact"
            tabIndex={drawerOpen ? 0 : -1}
            className={`mobile-drawer__cta ${currentPath === '/contact' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              setDrawerOpen(false);
              onNavigateContact();
            }}
          >
            <span>Let&apos;s Talk</span>
            <span className="pill-btn__dot" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
