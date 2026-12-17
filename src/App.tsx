import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SkillsSection } from './components/SkillsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { EducationTimeline } from './components/EducationTimeline';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { PortfolioFooter } from './components/PortfolioFooter';
import { DeveloperAssistant } from './components/DeveloperAssistant';
import { BackToTop } from './components/BackToTop';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('sma-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    try {
      window.localStorage.setItem('sma-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#10182D' : '#FAF9F6');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] selection:bg-[var(--accent-primary)]/30">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--text-on-accent)]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <ScrollProgress />
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ProjectShowcase />
          <SkillsSection />
          <CertificatesSection />
          <EducationTimeline />
          <AchievementsSection />
          <ContactSection />
        </main>

        <PortfolioFooter />
        <BackToTop />
        <DeveloperAssistant />
      </div>
    </MotionConfig>
  );
}

export default App;
