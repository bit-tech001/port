import type { ReactNode } from 'react';
import { Bot, Code2, Database, HeartPulse, ShoppingBag, Sparkles, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedList } from '@/registry/magicui/animated-list';

interface ActivityItem {
  name: string;
  description: string;
  icon: ReactNode;
  color: string;
  time: string;
}

const baseNotifications: ActivityItem[] = [
  {
    name: 'Devnexa AI Pipeline',
    description: 'RAG & LangChain engineering workflow',
    time: 'Active',
    icon: <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />,
    color: '#FF5500',
  },
  {
    name: 'Client E-Commerce Build',
    description: 'Storefront + Admin Inventory System',
    time: 'Shipped',
    icon: <ShoppingBag className="w-4 h-4 text-white" aria-hidden="true" />,
    color: '#00A88F',
  },
  {
    name: 'Bajaj Hackathon Winner',
    description: 'Competitive Software Engineering',
    time: 'Award',
    icon: <Trophy className="w-4 h-4 text-white" aria-hidden="true" />,
    color: '#E59500',
  },
  {
    name: 'SupportIQ Triage Engine',
    description: 'Automated retrieval & ticket routing',
    time: 'AI & SaaS',
    icon: <Bot className="w-4 h-4 text-white" aria-hidden="true" />,
    color: '#1E86FF',
  },
  {
    name: 'MiniLedger PostgreSQL',
    description: 'REST APIs, auth & relational ledger',
    time: 'Full-Stack',
    icon: <Database className="w-4 h-4 text-white" aria-hidden="true" />,
    color: '#15803D',
  },
  {
    name: 'SmartMED Clinical Flow',
    description: 'Structured patient & scheduling suite',
    time: 'HealthTech',
    icon: <HeartPulse className="w-4 h-4 text-white" aria-hidden="true" />,
    color: '#7C3AED',
  },
  {
    name: '100+ DSA Challenges',
    description: 'LeetCode & GeeksforGeeks (C++ / Java)',
    time: 'Verified',
    icon: <Code2 className="w-4 h-4 text-white" aria-hidden="true" />,
    color: '#FF3D71',
  },
];

const notifications = Array.from({ length: 4 }, () => baseNotifications).flat();

function Notification({ name, description, icon, color, time }: ActivityItem) {
  return (
    <figure
      className={cn(
        'relative mx-auto min-h-fit w-full max-w-[420px] cursor-pointer overflow-hidden rounded-2xl p-4',
        'transition-all duration-200 ease-in-out hover:scale-[102%]',
        'bg-[var(--theme-input-bg)] border border-[var(--theme-border)] shadow-[0_2px_10px_rgba(0,0,0,0.03)]',
        'hover:border-[var(--theme-border-strong)]'
      )}
    >
      <div className="flex flex-row items-center gap-3.5">
        <div
          className="flex size-10 items-center justify-center rounded-2xl shrink-0 shadow-xs"
          style={{ backgroundColor: color }}
        >
          {icon}
        </div>
        <div className="flex flex-col overflow-hidden min-w-0">
          <figcaption className="flex flex-row items-center text-[var(--theme-ink)] font-display font-semibold whitespace-nowrap">
            <span className="text-[14.5px] sm:text-[15.5px] truncate">{name}</span>
            <span className="mx-1.5 text-[var(--theme-ink-muted)]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-label text-[11px] font-medium text-[var(--theme-ink-muted)] shrink-0">
              {time}
            </span>
          </figcaption>
          <p className="text-[13px] font-normal text-[var(--theme-ink-secondary)] truncate">
            {description}
          </p>
        </div>
      </div>
    </figure>
  );
}

export function AnimatedListDemo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative flex h-[430px] sm:h-[460px] w-full flex-col overflow-hidden p-1 sm:p-2',
        className
      )}
    >
      <AnimatedList delay={1800}>
        {notifications.map((item, idx) => (
          <Notification {...item} key={`${item.name}-${idx}`} />
        ))}
      </AnimatedList>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[var(--theme-card)] to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
