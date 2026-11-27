import type { CSSProperties } from 'react';
import { EXPERIENCES } from '../utils/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[var(--theme-border)]"
    >
      <div className="reveal-up max-w-2xl">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--theme-accent)] font-medium">
          04. Professional Experience
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--theme-ink)]">
          Industry roles, internships &amp; freelance builds
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5">
        {EXPERIENCES.map((exp, idx) => (
          <article
            key={exp.id}
            style={{ '--reveal-delay': `${idx * 55}ms` } as CSSProperties}
            className="reveal-up themed-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
          >
            <div className="lg:col-span-4">
              <div className="font-mono-label text-xs font-semibold text-[var(--theme-accent)]">
                {exp.badge}
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--theme-ink)]">
                {exp.role}
              </h3>
              <div className="mt-1 text-sm text-[var(--theme-ink-muted)]">
                {exp.company} · {exp.location}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <p className="text-[15.5px] leading-[1.65] text-[var(--theme-ink)]">
                {exp.description}
              </p>
              <ul className="space-y-2 text-[14px] leading-[1.6] text-[var(--theme-ink-secondary)]">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-[1px] bg-[var(--theme-accent)] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
