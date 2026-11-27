import {
  ACHIEVEMENTS,
  EDUCATION,
  type CardThemeId,
} from '../utils/portfolio';
import { CardThemeSelector } from './CardThemeSelector';

const METRICS = [
  { value: "CSE '27", label: 'The Assam Kaziranga Univ.' },
  { value: '5–10+', label: 'Freelance Client Projects' },
  { value: '6', label: 'Industry & Intern Roles' },
  { value: '100+', label: 'Coding Challenges Solved' },
];

interface AboutSectionProps {
  activeTheme: CardThemeId;
  onSelectTheme: (themeId: CardThemeId) => void;
}

export function AboutSection({ activeTheme, onSelectTheme }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[var(--theme-border)]"
    >
      <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--theme-accent)] font-medium">
            01. About Me &amp; Career Vision
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--theme-ink)] text-balance">
            Building scalable web applications, AI-powered platforms, and SaaS products.
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-5 text-[15.5px] leading-[1.68] text-[var(--theme-ink-secondary)]">
          <p>
            I&apos;m <strong className="font-semibold text-[var(--theme-ink)]">Bitu Pathakk</strong>, a
            Computer Science &amp; Engineering student at{' '}
            <strong className="font-semibold text-[var(--theme-ink)]">
              The Assam Kaziranga University
            </strong>{' '}
            (graduating 2027), Full-Stack Developer, and aspiring Software Engineer passionate about
            solving real-world problems through software.
          </p>
          <p>
            I have hands-on experience delivering full-stack web applications, REST APIs, database
            architectures, and custom client systems—including a car rental booking website and a
            clothing e-commerce platform with an admin dashboard and inventory management.
          </p>
          <p>
            Beyond core web engineering, I actively build with Artificial Intelligence,
            Retrieval-Augmented Generation (RAG), LangChain, and Spring AI—working toward my
            long-term vision of launching impactful SaaS products and a software company serving
            international clients.
          </p>
        </div>
      </div>

      {/* Full-Width 4-Column Proof Strip */}
      <div className="reveal-up mt-12 themed-card rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--theme-border)] overflow-hidden">
        {METRICS.map((metric) => (
          <div key={metric.label} className="py-6 px-5 sm:px-7">
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--theme-ink)] tabular-nums">
              {metric.value}
            </div>
            <div className="mt-1.5 text-[13px] text-[var(--theme-ink-muted)]">{metric.label}</div>
          </div>
        ))}
      </div>

      {/* Card Theme Selector Bar */}
      <div className="reveal-up mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--theme-border)]">
        <div>
          <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-ink-muted)] block">
            Portfolio Card Theme
          </span>
          <p className="text-sm text-[var(--theme-ink-secondary)] mt-0.5">
            Switch surface contrast and card palette across the site.
          </p>
        </div>
        <CardThemeSelector activeTheme={activeTheme} onSelectTheme={onSelectTheme} />
      </div>

      {/* Education & Achievements Themed Cards */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Education Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-ink-muted)]">
            Education
          </h3>
          {EDUCATION.map((edu, idx) => (
            <article
              key={edu.id}
              className="reveal-up themed-card rounded-2xl p-6"
              style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
            >
              <div className="font-mono-label text-xs text-[var(--theme-accent)] font-medium">
                {edu.period}
              </div>
              <h4 className="mt-1.5 font-display text-lg font-bold text-[var(--theme-ink)]">
                {edu.degree}
              </h4>
              <p className="mt-1 text-sm text-[var(--theme-ink-secondary)]">{edu.institution}</p>
              <div className="mt-3 pt-3 border-t border-[var(--theme-border)] font-mono-label text-xs font-medium text-[var(--theme-ink-muted)]">
                {edu.focus}
              </div>
            </article>
          ))}
        </div>

        {/* Achievements Cards (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-ink-muted)]">
            Achievements &amp; Recognition
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map((ach, idx) => (
              <article
                key={ach.id}
                className={`reveal-up themed-card rounded-2xl p-6 flex flex-col justify-between ${
                  idx === 2 ? 'sm:col-span-2' : ''
                }`}
                style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="font-mono-label text-[11px] text-[var(--theme-accent)] font-semibold">
                      {ach.subtitle}
                    </span>
                    {ach.logos && ach.logos.length > 0 && (
                      <div className="flex items-center gap-2 shrink-0">
                        {ach.logos.map((logo) =>
                          logo.variant === 'circle-dark' ? (
                            <div
                              key={logo.alt}
                              className="w-9 h-9 rounded-full bg-[#1C1C1C] border border-[var(--theme-border)]/80 inline-flex items-center justify-center shrink-0 overflow-hidden"
                            >
                              <img
                                src={logo.src}
                                alt={logo.alt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover scale-[1.08] select-none"
                              />
                            </div>
                          ) : logo.variant === 'dark' ? (
                            <div
                              key={logo.alt}
                              className="h-9 px-1.5 rounded-lg bg-[#141418] border border-[var(--theme-border)]/80 inline-flex items-center justify-center shrink-0 overflow-hidden"
                            >
                              <img
                                src={logo.src}
                                alt={logo.alt}
                                referrerPolicy="no-referrer"
                                className="h-8 w-auto max-w-[96px] object-contain select-none"
                              />
                            </div>
                          ) : (
                            <div
                              key={logo.alt}
                              className="h-9 px-2.5 rounded-lg bg-white border border-[var(--theme-border)]/80 inline-flex items-center justify-center shrink-0 overflow-hidden"
                            >
                              <img
                                src={logo.src}
                                alt={logo.alt}
                                referrerPolicy="no-referrer"
                                className="h-7 w-auto max-w-[96px] object-contain select-none"
                              />
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                  <h4 className="font-display text-lg font-bold text-[var(--theme-ink)]">
                    {ach.title}
                  </h4>
                  <p className="mt-2 text-sm leading-[1.6] text-[var(--theme-ink-secondary)]">
                    {ach.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
