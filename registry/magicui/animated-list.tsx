import React, { useEffect, useMemo, useState, type ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full animate-list-item">{children}</div>;
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<'div'> {
  children: React.ReactNode;
  delay?: number;
}

export const AnimatedList = React.memo(
  ({ children, className, delay = 1400, ...props }: AnimatedListProps) => {
    const childrenArray = useMemo(() => React.Children.toArray(children), [children]);
    const initialCount = Math.min(3, childrenArray.length);
    const [index, setIndex] = useState(initialCount > 0 ? initialCount - 1 : 0);

    useEffect(() => {
      if (childrenArray.length <= 1) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const timeout = window.setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % childrenArray.length);
      }, delay);

      return () => window.clearTimeout(timeout);
    }, [index, delay, childrenArray.length]);

    const itemsToShow = useMemo(() => {
      if (childrenArray.length === 0) return [];
      const windowSize = Math.min(5, childrenArray.length);
      const visible: React.ReactNode[] = [];
      for (let i = 0; i < windowSize; i++) {
        const itemIndex = (index - i + childrenArray.length) % childrenArray.length;
        const el = childrenArray[itemIndex];
        if (React.isValidElement(el)) {
          visible.push(
            React.cloneElement(el, {
              key: `${itemIndex}-${index - i}`,
            })
          );
        } else {
          visible.push(el);
        }
      }
      return visible;
    }, [index, childrenArray]);

    return (
      <div className={cn('flex flex-col items-center gap-3.5', className)} {...props}>
        {itemsToShow.map((item, idx) => (
          <AnimatedListItem key={(item as React.ReactElement)?.key ?? idx}>
            {item}
          </AnimatedListItem>
        ))}
      </div>
    );
  }
);

AnimatedList.displayName = 'AnimatedList';
