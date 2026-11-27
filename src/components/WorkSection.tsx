import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PROJECTS,
  filterProjects,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/portfolio';
import { TechIcon } from './TechIcon';

const CATEGORIES: ProjectCategory[] = ['All', 'AI & SaaS', 'Full-Stack', 'Client Work'];

interface WorkSectionProps {
  isDarkTheme: boolean;
  onNavigateContact: (prefillScope?: ProjectItem['category']) => void;
}

export function WorkSection({ isDarkTheme, onNavigateContact }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = filterProjects(PROJECTS, activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="work"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[var(--theme-border)]"
    >
      <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--theme-accent)] font-medium">
            03. Featured Projects &amp; Client Work
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--theme-ink)]">
            Software platforms &amp; client builds
          </h2>
          <p className="mt-2 text-sm text-[var(--theme-ink-muted)]">
            Includes Devnexa, SmartMED, SupportIQ, MiniLedger, and production client systems.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--theme-card-muted)] rounded-xl self-start md:self-auto"
          role="tablist"
          aria-label="Filter portfolio projects by category"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] ${
                  isSelected
                    ? 'bg-[var(--theme-card)] text-[var(--theme-ink)] shadow-xs font-semibold'
                    : 'text-[var(--theme-ink-muted)] hover:text-[var(--theme-ink)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleProjects.map((project, idx) => {
          const previewBg = isDarkTheme ? project.darkAccentBg : project.accentBg;
          const previewInk = isDarkTheme ? project.darkAccentInk : project.accentInk;

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
              className="reveal-up group text-left themed-card rounded-2xl overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)]"
            >
              {/* Architectural Visual Preview Header */}
              <div
                className="w-full h-52 sm:h-56 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-colors duration-200"
                style={{ backgroundColor: previewBg }}
              >
                <div className="flex items-center justify-between text-xs font-mono-label text-[var(--theme-ink-secondary)]">
                  <span>0{idx + 1} · {project.category}</span>
                  <span>{project.year}</span>
                </div>

                <div className="relative z-10">
                  <div
                    className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-tight"
                    style={{ color: previewInk }}
                  >
                    {project.title.split('—')[0].trim()}
                  </div>
                  <div className="mt-1 text-xs font-mono-label text-[var(--theme-ink-secondary)]">
                    {project.client} · {project.location}
                  </div>
                </div>

                {/* Primary KPI readout */}
                <div className="flex items-center gap-6 pt-3 border-t border-[var(--theme-border)]">
                  {project.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label}>
                      <span className="font-display text-base sm:text-lg font-bold text-[var(--theme-ink)] tabular-nums">
                        {metric.value}
                      </span>
                      <span className="ml-1.5 text-[11.5px] text-[var(--theme-ink-muted)]">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Details Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between w-full">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="w-5 h-5 text-[var(--theme-ink-muted)] group-hover:text-[var(--theme-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[var(--theme-ink-secondary)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--theme-border)] flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-[var(--theme-ink-muted)] font-mono-label">
                  {project.stack.map((tech) => (
                    <span key={tech} className="inline-flex items-center gap-1.5">
                      <TechIcon name={tech} size={13} className="text-[var(--theme-accent)]" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="animate-modal-in w-full max-w-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="p-6 sm:p-8 flex items-start justify-between gap-4 border-b border-[var(--theme-border)]"
              style={{
                backgroundColor: isDarkTheme
                  ? selectedProject.darkAccentBg
                  : selectedProject.accentBg,
              }}
            >
              <div>
                <div className="font-mono-label text-xs text-[var(--theme-ink-secondary)]">
                  {selectedProject.category} · {selectedProject.location} · {selectedProject.year}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--theme-ink)]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--theme-ink-secondary)]">
                  {selectedProject.client}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 rounded-full bg-[var(--theme-card)] border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-ink)] hover:border-[var(--theme-border-strong)] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-3 gap-4 border-b border-[var(--theme-border)] pb-6">
                {selectedProject.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-display text-xl sm:text-2xl font-bold text-[var(--theme-ink)] tabular-nums">
                      {metric.value}
                    </div>
                    <div className="text-xs text-[var(--theme-ink-muted)] mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--theme-ink)]">
                  Overview
                </h4>
                <p className="mt-2 text-[15px] leading-[1.65] text-[var(--theme-ink-secondary)]">
                  {selectedProject.summary}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--theme-ink)]">
                  Technical Architecture
                </h4>
                <p className="mt-2 text-[15px] leading-[1.65] text-[var(--theme-ink-secondary)]">
                  {selectedProject.architecture}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--theme-ink)]">
                  Stack Delivered
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-3 font-mono-label text-xs text-[var(--theme-ink-secondary)]">
                  {selectedProject.stack.map((tech) => (
                    <span key={tech} className="inline-flex items-center gap-1.5">
                      <TechIcon name={tech} size={14} className="text-[var(--theme-accent)]" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--theme-border)] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full border border-[var(--theme-border)] text-xs font-medium text-[var(--theme-ink)] hover:border-[var(--theme-border-strong)] transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const cat = selectedProject.category;
                    setSelectedProject(null);
                    onNavigateContact(cat);
                  }}
                  className="inline-flex items-center gap-2 bg-[var(--theme-cta-bg)] text-[var(--theme-cta-ink)] text-xs font-medium px-5 py-2.5 rounded-full hover:bg-[var(--theme-accent)] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Discuss similar work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
