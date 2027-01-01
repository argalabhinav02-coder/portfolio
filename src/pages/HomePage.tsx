import { AboutSection } from '../sections/AboutSection';
import { ContactFooterSection } from '../sections/ContactFooterSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { HeroSection } from '../sections/HeroSection';
import { ServicesSection } from '../sections/ServicesSection';
import { WorkSection } from '../sections/WorkSection';

interface HomePageProps {
  accentHex: string;
  onScrollToSection: (sectionId: string) => void;
  onOpenProject: (slug: string) => void;
  onNavigateContact: () => void;
  onScrollTop: () => void;
}

export function HomePage({
  accentHex,
  onScrollToSection,
  onOpenProject,
  onNavigateContact,
  onScrollTop,
}: HomePageProps) {
  return (
    <main>
      <HeroSection
        onExploreWork={() => onScrollToSection('work')}
        onConnect={() => onScrollToSection('contact')}
      />
      <WorkSection onOpenProject={onOpenProject} />
      <AboutSection accentHex={accentHex} />
      <ServicesSection />
      <ExperienceSection />
      <ContactFooterSection
        accentHex={accentHex}
        onNavigateContact={onNavigateContact}
        onScrollTop={onScrollTop}
      />
    </main>
  );
}
