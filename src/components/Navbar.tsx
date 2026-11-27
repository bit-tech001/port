import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROFILE, formatIstTime, type CardThemeId } from '../utils/portfolio';
import { CardThemeSelector } from './CardThemeSelector';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  activeTheme: CardThemeId;
  onSelectTheme: (themeId: CardThemeId) => void;
}

export function Navbar({
  onNavigate,
  onOpenResume,
  activeTheme,
  onSelectTheme,
}: NavbarProps) {
  const [istTime, setIstTime] = useState(() => formatIstTime(new Date()));
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIstTime(formatIstTime(new Date()));
    }, 15_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header className="relative z-30 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 pb-3 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="inline-flex items-center gap-2.5 text-[var(--theme-ink)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] rounded-full pr-2"
          aria-label="bitu.dev home"
        >
          <span className="w-6 h-6 rounded-full bg-[var(--theme-cta-bg)] flex items-center justify-center shrink-0">
            <span className="font-display text-[10px] font-extrabold text-[var(--theme-cta-ink)] tracking-tight leading-none">
              BP
            </span>
          </span>
          <span className="font-display text-[17px] tracking-[-0.03em]">
            <strong className="font-bold">{PROFILE.brandHandle}</strong>
            <span className="font-normal text-[var(--theme-ink-secondary)]">
              {PROFILE.brandSuffix}
            </span>
          </span>
        </a>

        {/* Zone 2: Availability & Live India IST Clock */}
        <div className="hidden md:flex items-center gap-3 text-[10.5px] tracking-[0.08em] uppercase font-mono-label text-[var(--theme-ink-secondary)]">
          <span className="inline-flex items-center gap-2 font-medium text-[var(--theme-ink)]">
            <span
              className="w-2 h-2 rounded-[2px] bg-[var(--theme-accent)] inline-block shrink-0"
              aria-hidden="true"
            />
            OPEN TO OPPORTUNITIES
          </span>
          <span className="text-[var(--theme-ink-muted)]" aria-hidden="true">
            ·
          </span>
          <span className="text-[var(--theme-ink-muted)]" data-testid="local-clock">
            ASSAM {istTime} IST
          </span>
        </div>

        {/* Zone 3: Primary Action + Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hidden sm:inline-flex items-center gap-2 bg-[var(--theme-cta-bg)] text-[var(--theme-cta-ink)] text-[13px] font-medium px-5 py-2.5 rounded-full hover:bg-[var(--theme-accent)] hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="w-10 h-10 rounded-full bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex flex-col items-center justify-center gap-1.5 text-[var(--theme-ink)] hover:border-[var(--theme-border-strong)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)]"
          >
            <span className="w-4 h-[1.75px] bg-[var(--theme-ink)] rounded-full" />
            <span className="w-4 h-[1.75px] bg-[var(--theme-ink)] rounded-full" />
          </button>
        </div>
      </header>

      {/* Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div
            className="w-full max-w-sm bg-[var(--theme-canvas)] h-full p-7 flex flex-col justify-between border-l border-[var(--theme-border)] shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[var(--theme-border)]">
                <span className="font-display text-[17px] tracking-[-0.03em] text-[var(--theme-ink)]">
                  <strong className="font-bold">{PROFILE.brandHandle}</strong>
                  <span className="font-normal text-[var(--theme-ink-secondary)]">
                    {PROFILE.brandSuffix}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-full bg-[var(--theme-card)] border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-ink)] hover:border-[var(--theme-border-strong)] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1.5" aria-label="Drawer menu">
                {[
                  { id: 'hero', label: 'Home' },
                  { id: 'about', label: 'About & Education' },
                  { id: 'skills', label: 'Technical Skills' },
                  { id: 'work', label: 'Featured Projects' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'contact', label: 'Contact' },
                ].map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="group flex items-baseline justify-between py-2.5 px-2 text-left border-b border-[var(--theme-border)] hover:border-[var(--theme-border-strong)] transition-colors cursor-pointer"
                  >
                    <span className="font-display text-xl font-semibold tracking-tight text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)] transition-colors">
                      {item.label}
                    </span>
                    <span className="font-mono-label text-xs text-[var(--theme-ink-muted)]">
                      0{index + 1}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenResume();
                  }}
                  className="group flex items-baseline justify-between py-2.5 px-2 text-left border-b border-[var(--theme-border)] hover:border-[var(--theme-border-strong)] transition-colors cursor-pointer"
                >
                  <span className="font-display text-xl font-semibold tracking-tight text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)] transition-colors inline-flex items-center gap-2">
                    Resume Summary
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <span className="font-mono-label text-xs text-[var(--theme-ink-muted)]">
                    CV
                  </span>
                </button>
              </nav>

              {/* Drawer Card Theme Switcher */}
              <div className="mt-7 pt-5 border-t border-[var(--theme-border)]">
                <span className="font-mono-label text-[10.5px] uppercase tracking-[0.12em] text-[var(--theme-ink-muted)] block mb-3">
                  Card Theme
                </span>
                <CardThemeSelector
                  activeTheme={activeTheme}
                  onSelectTheme={onSelectTheme}
                  compact
                />
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--theme-border)] space-y-4">
              <div className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--theme-ink-muted)] flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-[2px] bg-[var(--theme-accent)]" />
                  Open to Opportunities
                </span>
                <span>ASSAM {istTime} IST</span>
              </div>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="w-full inline-flex items-center justify-center gap-2 bg-[var(--theme-cta-bg)] text-[var(--theme-cta-ink)] text-sm font-medium py-3.5 px-6 rounded-full hover:bg-[var(--theme-accent)] hover:text-white transition-colors cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
