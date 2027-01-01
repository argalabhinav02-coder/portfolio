import Lenis from 'lenis';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './animations/gsapConfig';
import { AccentSwitcher } from './components/AccentSwitcher';
import { Navbar } from './components/Navbar';
import { PROJECTS } from './data/projects';
import { useAccent } from './hooks/useAccent';
import { useTheme } from './hooks/useTheme';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { accent, accents, setAccentById } = useAccent();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const lenisRef = useRef<Lenis | null>(null);

  // Sync Lenis smooth scrolling cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Browser back/forward navigation
  useEffect(() => {
    const onPop = () => {
      setPathname(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigateTo = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const doScroll = () => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -20, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (pathname !== '/') {
      window.history.pushState({}, '', `/#${sectionId}`);
      setPathname('/');
      window.setTimeout(() => {
        ScrollTrigger.refresh();
        doScroll();
      }, 80);
    } else {
      doScroll();
    }
  }, [pathname]);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      if (sectionId) {
        scrollToSection(sectionId);
      } else {
        navigateTo('/');
      }
    },
    [navigateTo, scrollToSection]
  );

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.25 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Resolve route
  const projectMatch = pathname.startsWith('/work/') ? pathname.replace('/work/', '').replace(/\/$/, '') : null;
  const activeProject = projectMatch ? PROJECTS.find((p) => p.slug === projectMatch) : null;
  const isContact = pathname.replace(/\/$/, '') === '/contact';

  // Update document title dynamically per view
  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title} — Abhinav Argal · Viva Technologies`;
    } else if (isContact) {
      document.title = 'Contact — Abhinav Argal · CEO, Viva Technologies';
    } else {
      document.title = 'Abhinav Argal — CEO, Technology Leader & Digital Innovator';
    }
  }, [activeProject, isContact]);

  return (
    <div className="page-shell">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateHome={handleNavigateHome}
        onNavigateContact={() => navigateTo('/contact')}
        currentPath={pathname}
      />

      <AccentSwitcher accents={accents} activeId={accent.id} onSelect={setAccentById} />

      {activeProject ? (
        <ProjectDetailPage
          project={activeProject}
          accentHex={accent.hex}
          onBackHome={() => handleNavigateHome('work')}
          onOpenProject={(slug) => navigateTo(`/work/${slug}`)}
          onNavigateContact={() => navigateTo('/contact')}
          onScrollTop={handleScrollTop}
        />
      ) : isContact ? (
        <ContactPage accentHex={accent.hex} onBackHome={() => handleNavigateHome()} />
      ) : (
        <HomePage
          accentHex={accent.hex}
          onScrollToSection={scrollToSection}
          onOpenProject={(slug) => navigateTo(`/work/${slug}`)}
          onNavigateContact={() => navigateTo('/contact')}
          onScrollTop={handleScrollTop}
        />
      )}
    </div>
  );
}
