'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface ScrollProgressProps {
  containerRef: React.RefObject<HTMLElement>;
  className?: string;
}

export function ScrollProgress({ containerRef, className }: ScrollProgressProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateScrollProgress = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    // Initial calculation
    updateScrollProgress();

    // Add scroll event listener
    container.addEventListener('scroll', updateScrollProgress);

    // Cleanup
    return () => {
      container.removeEventListener('scroll', updateScrollProgress);
    };
  }, [containerRef]);

  return (
    <div
      className={cn('h-1 transition-all duration-150 ease-out', className)}
      style={{
        width: `${scrollProgress}%`,
      }}
    />
  );
}
