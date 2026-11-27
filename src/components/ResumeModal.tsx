import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../utils/portfolio';
import { TechIcon } from './TechIcon';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="animate-modal-in w-full max-w-3xl bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-7 border-b border-[var(--theme-border)] flex items-center justify-between gap-4 bg-[var(--theme-card-muted)]/40">
          <div>
            <span className="font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[var(--theme-accent)] font-medium block">
              Curriculum Vitae
            </span>
            <h2
              id="resume-modal-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[var(--theme-ink)]"
            >
              {PROFILE.name} — Software Engineer &amp; Full-Stack Developer
            </h2>
            <p className="text-xs text-[var(--theme-ink-muted)] mt-1">
              {PROFILE.email} · {PROFILE.location} · {PROFILE.university}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--theme-cta-bg)] text-[var(--theme-cta-ink)] text-xs font-medium hover:bg-[var(--theme-accent)] hover:text-white transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="w-10 h-10 rounded-full bg-[var(--theme-card)] border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-ink)] hover:border-[var(--theme-border-strong)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-7 text-sm">
          {/* Summary */}
          <section className="space-y-1.5">
            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
              Profile Summary
            </h3>
            <p className="text-[var(--theme-ink-secondary)] leading-relaxed">
              {PROFILE.headline}
            </p>
          </section>

          {/* Education */}
          <section className="space-y-2.5">
            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
              Education
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-input-bg)]"
                >
                  <div className="font-semibold text-[var(--theme-ink)]">{edu.degree}</div>
                  <div className="text-xs text-[var(--theme-ink-secondary)] mt-0.5">
                    {edu.institution}
                  </div>
                  <div className="text-xs font-mono-label text-[var(--theme-ink-muted)] mt-2">
                    {edu.period} · {edu.focus}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-2.5">
            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
              Technical Skills
            </h3>
            <div className="space-y-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.index}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 py-2 border-b border-[var(--theme-border)] last:border-b-0"
                >
                  <span className="font-semibold text-[var(--theme-ink)] sm:w-48 shrink-0">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-label text-xs text-[var(--theme-ink-secondary)]">
                    {group.technologies.map((tech) => (
                      <span key={tech} className="inline-flex items-center gap-1">
                        <TechIcon name={tech} size={12.5} className="text-[var(--theme-accent)]" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="space-y-3">
            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
              Experience
            </h3>
            <div className="space-y-3">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-input-bg)]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[var(--theme-ink)]">
                      {exp.role} — {exp.company}
                    </span>
                    <span className="font-mono-label text-[11px] text-[var(--theme-ink-muted)]">
                      {exp.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--theme-ink-secondary)] leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects & Achievements */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <h3 className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
                Key Projects
              </h3>
              <ul className="space-y-1.5 text-xs text-[var(--theme-ink-secondary)]">
                {PROJECTS.map((project) => (
                  <li key={project.id}>
                    <strong className="text-[var(--theme-ink)]">{project.title}</strong> ·{' '}
                    {project.category}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
                Achievements
              </h3>
              <ul className="space-y-1.5 text-xs text-[var(--theme-ink-secondary)]">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.id}>
                    <strong className="text-[var(--theme-ink)]">{ach.title}</strong> —{' '}
                    {ach.subtitle}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
