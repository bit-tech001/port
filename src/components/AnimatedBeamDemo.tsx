import { forwardRef, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { AnimatedBeam } from '@/registry/magicui/animated-beam';

interface CircleProps {
  className?: string;
  children?: ReactNode;
  label: string;
  onInspect?: (label: string | null) => void;
}

const Circle = forwardRef<HTMLDivElement, CircleProps>(
  ({ className, children, label, onInspect }, ref) => {
    return (
      <div
        ref={ref}
        tabIndex={0}
        role="img"
        aria-label={label}
        title={label}
        onMouseEnter={() => onInspect?.(label)}
        onMouseLeave={() => onInspect?.(null)}
        onFocus={() => onInspect?.(label)}
        onBlur={() => onInspect?.(null)}
        className={cn(
          'z-10 flex size-12 sm:size-13 items-center justify-center rounded-full border p-2.5 sm:p-3 transition-transform duration-200 hover:scale-110 focus:scale-110 focus:outline-none',
          'bg-[var(--theme-card)] border-[var(--theme-border)] shadow-[0_6px_22px_-8px_rgba(0,0,0,0.22)]',
          'hover:border-[var(--theme-accent)] focus:border-[var(--theme-accent)]',
          className
        )}
      >
        {children}
      </div>
    );
  }
);

Circle.displayName = 'Circle';

export function AnimatedBeamDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reactRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);
  const postgresRef = useRef<HTMLDivElement>(null);
  const aiHubRef = useRef<HTMLDivElement>(null);
  const springRef = useRef<HTMLDivElement>(null);
  const dockerRef = useRef<HTMLDivElement>(null);
  const githubRef = useRef<HTMLDivElement>(null);

  const [inspectedTool, setInspectedTool] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center justify-between w-full">
      <div
        className="relative flex h-[280px] sm:h-[300px] w-full items-center justify-center overflow-hidden px-4 sm:px-10 py-6"
        ref={containerRef}
      >
        <div className="flex size-full max-h-[210px] max-w-lg flex-col items-stretch justify-between gap-8">
          <div className="flex flex-row items-center justify-between">
            <Circle ref={reactRef} label="React.js & Next.js — Frontend UI" onInspect={setInspectedTool}>
              <ToolIcons.react />
            </Circle>
            <Circle ref={springRef} label="Java & Spring Boot — Backend Services" onInspect={setInspectedTool}>
              <ToolIcons.springBoot />
            </Circle>
          </div>

          <div className="flex flex-row items-center justify-between">
            <Circle ref={nodeRef} label="Node.js & Express — REST APIs" onInspect={setInspectedTool}>
              <ToolIcons.nodejs />
            </Circle>
            <Circle
              ref={aiHubRef}
              label="LangChain & RAG — AI Workflow Core"
              onInspect={setInspectedTool}
              className="size-16 sm:size-[70px] border-2 border-[var(--theme-accent)]/45 p-3.5"
            >
              <ToolIcons.langchainHub />
            </Circle>
            <Circle ref={dockerRef} label="Docker — Containerized Delivery" onInspect={setInspectedTool}>
              <ToolIcons.docker />
            </Circle>
          </div>

          <div className="flex flex-row items-center justify-between">
            <Circle ref={postgresRef} label="PostgreSQL — Relational Database" onInspect={setInspectedTool}>
              <ToolIcons.postgresql />
            </Circle>
            <Circle ref={githubRef} label="Git & GitHub — Source & CI Shipping" onInspect={setInspectedTool}>
              <ToolIcons.github />
            </Circle>
          </div>
        </div>

        <AnimatedBeam
          containerRef={containerRef}
          fromRef={reactRef}
          toRef={aiHubRef}
          curvature={-70}
          endYOffset={-10}
          duration={4.2}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={nodeRef}
          toRef={aiHubRef}
          duration={3.8}
          delay={0.4}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={postgresRef}
          toRef={aiHubRef}
          curvature={70}
          endYOffset={10}
          duration={4.4}
          delay={0.8}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={springRef}
          toRef={aiHubRef}
          curvature={-70}
          endYOffset={-10}
          reverse
          duration={4.2}
          delay={0.2}
          gradientStartColor="#16a34a"
          gradientStopColor="#ff5500"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={dockerRef}
          toRef={aiHubRef}
          reverse
          duration={3.8}
          delay={0.6}
          gradientStartColor="#2563eb"
          gradientStopColor="#ff5500"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={githubRef}
          toRef={aiHubRef}
          curvature={70}
          endYOffset={10}
          reverse
          duration={4.4}
          delay={1.0}
          gradientStartColor="#7c3aed"
          gradientStopColor="#ff5500"
        />
      </div>

      <div className="mt-1 h-6 flex items-center justify-center text-center">
        <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--theme-ink-muted)]">
          {inspectedTool ? (
            <span className="text-[var(--theme-accent)] font-semibold">{inspectedTool}</span>
          ) : (
            'Frontend · APIs · Databases → AI & SaaS Core'
          )}
        </span>
      </div>
    </div>
  );
}

const ToolIcons = {
  react: () => (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
      <g stroke="#00D8FF" strokeWidth="1.4">
        <ellipse cx="12" cy="12" rx="10" ry="4.1" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  nodejs: () => (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
        fill="#5FA04E"
        fillOpacity="0.16"
        stroke="#5FA04E"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.8V9.2L14.5 14.8V9.2"
        stroke="#5FA04E"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  postgresql: () => (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="6" rx="7.2" ry="2.6" stroke="#3B82F6" strokeWidth="1.8" fill="#3B82F6" fillOpacity="0.14" />
      <path
        d="M4.8 6V12C4.8 13.44 8.02 14.6 12 14.6C15.98 14.6 19.2 13.44 19.2 12V6"
        stroke="#3B82F6"
        strokeWidth="1.8"
      />
      <path
        d="M4.8 12V18C4.8 19.44 8.02 20.6 12 20.6C15.98 20.6 19.2 19.44 19.2 18V12"
        stroke="#3B82F6"
        strokeWidth="1.8"
      />
    </svg>
  ),
  langchainHub: () => (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2.75L14.2 8.7L20.15 10.9L14.2 13.1L12 19.05L9.8 13.1L3.85 10.9L9.8 8.7L12 2.75Z"
        fill="var(--theme-accent)"
        fillOpacity="0.18"
        stroke="var(--theme-accent)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 15.5V20.5M16 18H21"
        stroke="var(--theme-accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="5.2" cy="18.2" r="1.4" fill="var(--theme-accent)" />
    </svg>
  ),
  springBoot: () => (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20.2 4.2C14 4.2 8.2 6.8 5.4 12C3.9 14.8 4.6 18.1 7.2 19.8C10.5 22 15.6 20.8 18.5 16.5C20.2 13.9 20.8 9.6 20.2 4.2Z"
        fill="#6DB33F"
        fillOpacity="0.16"
        stroke="#6DB33F"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M7.8 18.4C10.1 15.7 13.3 13.1 17.3 10.8"
        stroke="#6DB33F"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  docker: () => (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5.5" y="9" width="3" height="2.8" rx="0.4" fill="#2496ED" />
      <rect x="9.3" y="9" width="3" height="2.8" rx="0.4" fill="#2496ED" />
      <rect x="13.1" y="9" width="3" height="2.8" rx="0.4" fill="#2496ED" />
      <rect x="9.3" y="5.4" width="3" height="2.8" rx="0.4" fill="#2496ED" />
      <path
        d="M2.5 13.2H18.2C19.8 13.2 21 12.4 21.5 11.1C20.8 10.9 20.1 11 19.5 11.4C19.2 10 18.4 9.1 18.4 9.1C18.4 9.1 17.5 10.3 17.9 11.6H2.5C2.5 15.7 5.7 18.8 10.2 18.8C15.1 18.8 18.8 15.5 19.8 11.2"
        stroke="#2496ED"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  github: () => (
    <svg
      viewBox="0 0 24 24"
      className="size-full text-[var(--theme-ink)]"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  ),
};
