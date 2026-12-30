import React from 'react';
import { ProductStatus } from '@/types';
import { cn } from '@/lib/utils';

interface BadgeProps {
  status: ProductStatus | string;
  className?: string;
}

export function Badge({ status, className }: BadgeProps) {
  let badgeStyles = 'bg-charcoal-800 text-slate-300 border-charcoal-700';

  if (status === 'Live') {
    badgeStyles = 'bg-charcoal-950/85 text-emerald-400 border-emerald-400/50';
  } else if (status === 'Demo') {
    badgeStyles = 'bg-charcoal-950/85 text-sky-400 border-sky-400/50';
  } else if (status === 'In Development') {
    badgeStyles = 'bg-charcoal-950/85 text-amber-400 border-amber-400/50';
  } else if (status === 'Planned') {
    badgeStyles = 'bg-charcoal-950/85 text-purple-400 border-purple-400/50';
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-sans font-bold border tracking-wider uppercase',
        badgeStyles,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current animate-pulse" />
      {status}
    </span>
  );
}
