import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { HexagonPattern } from '@/registry/magicui/hexagon-pattern';
import { IconCloud } from '@/registry/magicui/icon-cloud';
import { CORE_STRENGTHS } from '../utils/portfolio';
import { AnimatedBeamDemo } from './AnimatedBeamDemo';
import { AnimatedListDemo } from './AnimatedListDemo';

const SKILLS_HEXAGONS: [number, number][] = [
  [1, 1],
  [4, 4],
  [2, 2],
  [3, 4],
  [5, 4],
  [8, 2],
  [6, 3],
  [8, 5],
  [10, 10],
  [12, 3],
  [14, 7],
  [16, 4],
  [18, 9],
  [20, 6],
  [22, 11],
];

const TECH_ITEMS: { slug: string; label: string }[] = [
  { slug: 'typescript', label: 'TypeScript' },
  { slug: 'javascript', label: 'JavaScript' },
  { slug: 'c', label: 'C' },
  { slug: 'cplusplus', label: 'C++' },
  { slug: 'openjdk', label: 'Java' },
  { slug: 'python', label: 'Python' },
  { slug: 'dart', label: 'Dart' },
  { slug: 'react', label: 'React' },
  { slug: 'flutter', label: 'Flutter' },
  { slug: 'android', label: 'Android' },
  { slug: 'html5', label: 'HTML5' },
  { slug: 'css', label: 'CSS3' },
  { slug: 'tailwindcss', label: 'Tailwind CSS' },
  { slug: 'nodedotjs', label: 'Node.js' },
  { slug: 'express', label: 'Express.js' },
  { slug: 'nextdotjs', label: 'Next.js' },
  { slug: 'springboot', label: 'Spring Boot' },
  { slug: 'prisma', label: 'Prisma' },
  { slug: 'postgresql', label: 'PostgreSQL' },
  { slug: 'mysql', label: 'MySQL' },
  { slug: 'mongodb', label: 'MongoDB' },
  { slug: 'firebase', label: 'Firebase' },
  { slug: 'langchain', label: 'LangChain & RAG' },
  { slug: 'nginx', label: 'Nginx' },
  { slug: 'vercel', label: 'Vercel' },
  { slug: 'testinglibrary', label: 'Testing Library' },
  { slug: 'jest', label: 'Jest' },
  { slug: 'cypress', label: 'Cypress' },
  { slug: 'docker', label: 'Docker' },
  { slug: 'git', label: 'Git' },
  { slug: 'jira', label: 'Jira' },
  { slug: 'github', label: 'GitHub' },
  { slug: 'gitlab', label: 'GitLab' },
  { slug: 'postman', label: 'Postman' },
  { slug: 'intellijidea', label: 'IntelliJ IDEA' },
  { slug: 'vscodium', label: 'VS Code' },
  { slug: 'androidstudio', label: 'Android Studio' },
  { slug: 'figma', label: 'Figma' },
];

export function IconCloudDemo() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const images = useMemo(
    () => TECH_ITEMS.map((item) => `https://cdn.simpleicons.org/${item.slug}/${item.slug}`),
    []
  );
  const labels = useMemo(() => TECH_ITEMS.map((item) => item.label), []);

  const activeLabel = activeIndex !== null ? labels[activeIndex] : null;

  return (
    <div className="relative flex flex-col items-center justify-center w-full overflow-hidden">
      <div className="relative w-full max-w-[390px] aspect-square mx-auto">
        <IconCloud images={images} labels={labels} onActiveChange={setActiveIndex} />
      </div>

      <div className="mt-2 h-6 flex items-center justify-center">
        <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--theme-ink-muted)] transition-opacity">
          {activeLabel ? (
            <span className="text-[var(--theme-accent)] font-semibold">{activeLabel}</span>
          ) : (
            'Drag to rotate · Click any technology'
          )}
        </span>
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-20 sm:py-24 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[var(--theme-border)]"
    >
      <HexagonPattern
        hexagons={SKILLS_HEXAGONS}
        className={cn(
          'mask-[radial-gradient(680px_circle_at_center,white,transparent)]',
          'inset-0 skew-y-6 opacity-90 z-0'
        )}
      />

      <div className="relative z-10 reveal-up flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--theme-accent)] font-medium">
            02. Technical Stack &amp; Core Strengths
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--theme-ink)]">
            Full-stack engineering from C++ to AI workflows
          </h2>
        </div>

        <p className="text-sm text-[var(--theme-ink-muted)] max-w-md">
          Complete technology stack spanning frontend UI, Java &amp; Node backends, relational/NoSQL
          databases, and RAG/LangChain AI integration.
        </p>
      </div>

      {/* Top Bento Row: Interactive 3D IconCloud + Live AnimatedList Feed */}
      <div className="relative z-10 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="reveal-up lg:col-span-6 themed-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
              3D Stack Sphere
            </span>
            <span className="font-mono-label text-[11px] text-[var(--theme-ink-muted)]">
              {TECH_ITEMS.length} Technologies
            </span>
          </div>
          <IconCloudDemo />
        </div>

        <div
          className="reveal-up lg:col-span-6 themed-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
          style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
              Live Build &amp; Milestone Stream
            </span>
            <span className="font-mono-label text-[11px] text-[var(--theme-ink-muted)]">
              Recent Highlights
            </span>
          </div>
          <AnimatedListDemo />
        </div>
      </div>

      {/* Bottom Bento Row: Animated Tool Architecture Beam + Core Strengths */}
      <div className="relative z-10 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="reveal-up lg:col-span-7 themed-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
              Architecture &amp; Tool Flow
            </span>
            <span className="font-mono-label text-[11px] text-[var(--theme-ink-muted)]">
              Full-Stack + AI
            </span>
          </div>
          <AnimatedBeamDemo />
        </div>

        <div
          className="reveal-up lg:col-span-5 themed-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--theme-accent)] font-semibold">
              Core Strengths
            </span>
            <span className="font-mono-label text-[11px] text-[var(--theme-ink-muted)]">
              {CORE_STRENGTHS.length} Pillars
            </span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 my-auto">
            {CORE_STRENGTHS.map((strength, idx) => (
              <li
                key={strength}
                className="flex items-center gap-3 rounded-xl px-3.5 py-2 bg-[var(--theme-input-bg)] border border-[var(--theme-border)] text-[13.5px] font-medium text-[var(--theme-ink-secondary)]"
              >
                <span className="font-mono-label text-[11px] text-[var(--theme-accent)] font-semibold w-5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="truncate">{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
