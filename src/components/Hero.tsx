import { useState } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { PROFILE } from '../utils/portfolio';
import { TechIcon } from './TechIcon';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
}

const ROLES = [
  'Software Developer',
  'Full-Stack Developer',
  'AI & SaaS Builder',
  'Software Engineer',
];
const MASCOT_GREETINGS = ['Hi!', 'AI + SaaS', 'B.Tech 27', "Let's Build"];

export function Hero({ onNavigate, onOpenResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mascotIndex, setMascotIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const activeRole = ROLES[roleIndex % ROLES.length];

  const handleCycleRole = () => {
    setRoleIndex((prev) => (prev + 1) % ROLES.length);
  };

  const handleCycleMascot = () => {
    setMascotIndex((prev) => (prev + 1) % MASCOT_GREETINGS.length);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-[calc(100vh-76px)] flex flex-col justify-between pt-3 pb-24 sm:pb-24 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto"
    >
      {/* Signature Warm Apricot Halftone Radial Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[680px] sm:h-[620px] lg:w-[760px] lg:h-[660px] hero-halftone-aura z-0"
        aria-hidden="true"
      />

      {/* Top Centered Role Badge */}
      <div className="relative z-10 flex justify-center mt-1 sm:mt-2 animate-hero-rise">
        <div className="inline-flex items-center gap-2 bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-[0_6px_24px_rgba(0,0,0,0.04)] rounded-full px-3.5 py-1.5 text-[11.5px] sm:text-[12.5px] font-medium text-[var(--theme-ink)]">
          <span
            className="w-2 h-2 rounded-[2px] bg-[var(--theme-accent)] shrink-0"
            aria-hidden="true"
          />
          <span>B.Tech CSE &apos;27</span>
          <span className="text-[var(--theme-ink-muted)]" aria-hidden="true">
            •
          </span>
          <span className="text-[var(--theme-ink-secondary)]">AI &amp; SaaS Builder</span>
        </div>
      </div>

      {/* Main Hero Display Lockup + Central Portrait Stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center mt-2 sm:mt-3">
        {/* Oversized Headline */}
        <div
          className="text-center select-none animate-hero-rise"
          style={{ animationDelay: '60ms' }}
        >
          <h1 className="font-display font-bold tracking-[-0.035em] text-[var(--theme-ink)] leading-[0.94] text-[52px] sm:text-[72px] md:text-[84px] lg:text-[106px] xl:text-[120px]">
            <span className="block md:inline">BITU </span>
            <span className="block md:inline">PATHAKK</span>
          </h1>

          <button
            type="button"
            onClick={handleCycleRole}
            title="Click to cycle specialty"
            className="mt-1 sm:mt-1.5 font-display font-light tracking-[-0.035em] text-[var(--theme-ink-muted)] hover:text-[var(--theme-ink)] transition-colors leading-[1.03] text-[30px] sm:text-[46px] md:text-[56px] lg:text-[68px] xl:text-[78px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] rounded-lg px-2"
          >
            {activeRole}
          </button>
        </div>

        {/* Stage: Left Info Rail + Center Cutout Portrait + Right Bio Rail */}
        <div className="relative w-full grid grid-cols-1 md:grid-cols-12 items-end gap-6 md:gap-4 mt-2 md:mt-0">
          {/* Left Floating Status Pill + Academic/Engineering Trust Block */}
          <div
            className="hidden md:flex md:col-span-4 flex-col justify-between h-full pb-4 pt-6 z-20 animate-hero-rise"
            style={{ animationDelay: '150ms' }}
          >
            <div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-[0_12px_32px_rgba(0,0,0,0.06)] rounded-full px-4 py-2.5 text-[13px] font-medium text-[var(--theme-ink)] hover:border-[var(--theme-accent)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)]"
              >
                <span className="w-4 h-4 rounded-[4px] border border-[var(--theme-accent)]/35 bg-[var(--theme-accent)]/12 flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-[1.5px] bg-[var(--theme-accent)]" />
                </span>
                <span>Open to Opportunities</span>
              </button>
            </div>

            <div className="mt-28 lg:mt-36 space-y-6">
              <div className="flex items-start gap-3 max-w-[315px]">
                {/* Overlapping Tech Stack Vector Badges */}
                <div className="flex items-center -space-x-2 shrink-0 pt-0.5" aria-hidden="true">
                  <span className="w-8 h-8 rounded-full bg-[#111111] border-2 border-[var(--theme-canvas)] flex items-center justify-center shadow-xs text-white">
                    <TechIcon name="React.js" size={14} />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#15803D] border-2 border-[var(--theme-canvas)] flex items-center justify-center shadow-xs text-white">
                    <TechIcon name="Spring Boot" size={14} />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#FF5500] border-2 border-[var(--theme-canvas)] flex items-center justify-center shadow-xs text-white">
                    <TechIcon name="RAG" size={14} />
                  </span>
                </div>

                <p className="text-[12px] leading-[1.45] text-[var(--theme-ink-secondary)]">
                  <strong className="font-semibold text-[var(--theme-ink)] block">
                    {PROFILE.university}
                  </strong>
                  B.Tech CSE &apos;27 · 5–10+ client projects shipped.
                </p>
              </div>

              {/* Scroll Cue */}
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2.5 text-[10px] font-mono-label tracking-[0.2em] uppercase text-[var(--theme-ink-muted)] hover:text-[var(--theme-ink)] transition-colors cursor-pointer"
              >
                <span className="w-[2px] h-4 bg-[var(--theme-accent)] rounded-full" aria-hidden="true" />
                <span>SCROLL</span>
              </button>
            </div>
          </div>

          {/* Center Cutout Portrait + Pixel Robot Mascot */}
          <div className="md:col-span-4 flex flex-col items-center relative z-20 md:-mt-20 lg:-mt-24">
            <div
              className="relative w-[270px] sm:w-[330px] md:w-[350px] lg:w-[390px] flex justify-center animate-hero-rise"
              style={{ animationDelay: '120ms' }}
            >
              {!imageError ? (
                <img
                  src="/assets/aistudio/UiJMRg6i_400x400-removebg-preview_dd909acb.png"
                  alt="Bitu Pathakk — Full-Stack Developer and Software Engineer"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 78%, transparent 98%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 98%)',
                  }}
                  className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_18px_36px_rgba(20,16,12,0.14)]"
                />
              ) : (
                <div className="w-[280px] h-[340px] rounded-3xl bg-gradient-to-b from-[#2A2826] to-[#111111] text-white flex flex-col items-center justify-center p-6 text-center">
                  <span className="font-display text-3xl font-bold">BP</span>
                  <span className="text-xs text-white/70 mt-2">BITU PATHAKK</span>
                </div>
              )}

              {/* Interactive Orange Pixel Robot Mascot + Speech Bubble perched on right shoulder */}
              <button
                type="button"
                onClick={handleCycleMascot}
                aria-label={`Pixel mascot greeting: ${MASCOT_GREETINGS[mascotIndex]}. Click to cycle greeting.`}
                className="animate-float-gentle absolute right-[9%] sm:right-[10%] top-[63%] sm:top-[65%] z-30 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-ink)] rounded-md"
              >
                {/* Speech Bubble */}
                <span className="absolute -top-8 left-6 bg-[#111111] text-white font-mono-label text-[10px] font-medium px-2.5 py-1 rounded-[3px] whitespace-nowrap shadow-md">
                  {MASCOT_GREETINGS[mascotIndex]}
                  <span
                    className="absolute -bottom-1 left-2 w-2 h-2 bg-[#111111] rotate-45"
                    aria-hidden="true"
                  />
                </span>

                {/* Crisp Pixel Bot SVG */}
                <svg
                  width="38"
                  height="40"
                  viewBox="0 0 38 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-[0_4px_10px_rgba(255,85,0,0.35)]"
                  aria-hidden="true"
                >
                  <rect x="13" y="2" width="12" height="10" fill="#FF5500" />
                  <rect x="18" y="5" width="3" height="3" fill="#111111" />
                  <rect x="7" y="12" width="24" height="14" fill="#FF5500" />
                  <rect x="2" y="15" width="5" height="9" fill="#FF5500" />
                  <rect x="31" y="15" width="5" height="9" fill="#FF5500" />
                  <rect x="10" y="26" width="6" height="11" fill="#FF5500" />
                  <rect x="22" y="26" width="6" height="11" fill="#FF5500" />
                </svg>
              </button>
            </div>
            <p className="relative z-30 -mt-3 font-mono-label text-[9.5px] tracking-[0.22em] uppercase text-[var(--theme-ink-muted)]">
              CSE &apos;27 · PORTFOLIO
            </p>
          </div>

          {/* Right Bio & CTA Column */}
          <div
            className="md:col-span-4 flex flex-col justify-end items-start md:pl-4 lg:pl-10 pb-4 z-20 animate-hero-rise"
            style={{ animationDelay: '180ms' }}
          >
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[var(--theme-ink-secondary)] max-w-[360px] mx-auto md:mx-0 text-center md:text-left">
              {PROFILE.headline}
            </p>

            <div className="mt-5 w-full flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 bg-[var(--theme-cta-bg)] text-[var(--theme-cta-ink)] text-[13.5px] font-medium px-5 py-3 rounded-full hover:bg-[var(--theme-accent)] hover:text-white transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-[0_8px_24px_rgba(17,17,17,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                <span>Get in Touch</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 bg-[var(--theme-card)] border border-[var(--theme-border)] text-[var(--theme-ink)] text-[13.5px] font-medium px-4 py-3 rounded-full hover:border-[var(--theme-border-strong)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)]"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </button>
            </div>

            {/* Mobile-only Academic/Trust Strip */}
            <div className="md:hidden mt-6 pt-5 border-t border-[var(--theme-border)] w-full flex items-center justify-center gap-3">
              <p className="text-[11.5px] leading-[1.35] text-[var(--theme-ink-secondary)] text-center">
                <strong className="font-semibold text-[var(--theme-ink)]">
                  B.Tech CSE &apos;27
                </strong>{' '}
                · The Assam Kaziranga University
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
