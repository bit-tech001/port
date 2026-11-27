import { useCallback, useEffect, useState } from 'react';
import { SmoothCursor } from '@/registry/magicui/smooth-cursor';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingDock, type DockSection } from './components/FloatingDock';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { WorkSection } from './components/WorkSection';
import {
  getCardThemeById,
  type CardThemeId,
  type ProjectItem,
} from './utils/portfolio';

const SECTION_IDS: DockSection[] = ['hero', 'about', 'work', 'experience', 'contact'];
const THEME_STORAGE_KEY = 'portfolio_card_theme';

export default function App() {
  const [activeSection, setActiveSection] = useState<DockSection>('hero');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [preferredScope, setPreferredScope] = useState<ProjectItem['category'] | undefined>(
    undefined
  );
  const [cardTheme, setCardTheme] = useState<CardThemeId>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return getCardThemeById(saved).id;
    } catch {
      return 'studio-cream';
    }
  });

  const activeThemeConfig = getCardThemeById(cardTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-card-theme', activeThemeConfig.id);
    if (activeThemeConfig.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, activeThemeConfig.id);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [activeThemeConfig]);

  const navigateTo = useCallback((sectionId: string) => {
    if (SECTION_IDS.includes(sectionId as DockSection)) {
      setActiveSection(sectionId as DockSection);
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateContactWithScope = useCallback(
    (scope?: ProjectItem['category']) => {
      if (scope) {
        setPreferredScope(scope);
      }
      navigateTo('contact');
    },
    [navigateTo]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as DockSection;
            if (SECTION_IDS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0,
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-up'));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '0px 0px -32px 0px',
        threshold: 0.04,
      }
    );

    const checkVisibleNow = () => {
      const viewportBottom = window.innerHeight * 1.05;
      for (const el of document.querySelectorAll<HTMLElement>('.reveal-up:not(.is-visible)')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportBottom) {
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
        }
      }
    };

    for (const el of revealElements) {
      revealObserver.observe(el);
    }

    checkVisibleNow();
    window.addEventListener('scroll', checkVisibleNow, { passive: true });

    const mutationObserver = new MutationObserver(() => {
      for (const el of document.querySelectorAll<HTMLElement>('.reveal-up:not(.is-visible)')) {
        revealObserver.observe(el);
      }
      checkVisibleNow();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      revealObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', checkVisibleNow);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] relative transition-colors duration-200">
      <Navbar
        onNavigate={navigateTo}
        onOpenResume={() => setResumeOpen(true)}
        activeTheme={activeThemeConfig.id}
        onSelectTheme={setCardTheme}
      />

      <main>
        <Hero onNavigate={navigateTo} onOpenResume={() => setResumeOpen(true)} />
        <AboutSection
          activeTheme={activeThemeConfig.id}
          onSelectTheme={setCardTheme}
        />
        <SkillsSection />
        <WorkSection
          isDarkTheme={activeThemeConfig.isDark}
          onNavigateContact={handleNavigateContactWithScope}
        />
        <ExperienceSection />
        <ContactSection
          preferredScope={preferredScope}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <FloatingDock
        activeSection={activeSection}
        onNavigate={navigateTo}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <SmoothCursor />
    </div>
  );
}
