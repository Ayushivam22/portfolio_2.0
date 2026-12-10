import { useCallback, useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import JudgeCaseStudy from './components/JudgeCaseStudy';
import SystemShowcase from './components/SystemShowcase';
import SelectedProjects from './components/SelectedProjects';
import Achievements from './components/Achievements';
import TechStack from './components/TechStack';
import ExperienceTimeline from './components/ExperienceTimeline';
import ContactFooter from './components/ContactFooter';
import ContactModal from './components/ContactModal';

export default function App() {
  const [ready, setReady] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const openContact = useCallback(() => {
    setContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setContactOpen(false);
  }, []);

  return (
    <div className="shelf">
      <a
        href="#judge"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to featured work
      </a>

      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenContact={openContact}
      />

      <main>
        <Hero ready={ready} onOpenContact={openContact} />
        <JudgeCaseStudy />
        <SystemShowcase />
        <SelectedProjects />
        <Achievements />
        <TechStack />
        <ExperienceTimeline />
      </main>

      <ContactFooter onOpenContact={openContact} />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </div>
  );
}
