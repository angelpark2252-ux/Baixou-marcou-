'use client';

import { cn } from '@/lib/utils';
import type { QueueStatus } from '@/lib/types';

interface QueueStatusBadgeProps {
  status: QueueStatus;
  peopleWaiting?: number;
  showPulse?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const statusConfig: Record<QueueStatus, { label: string; bgClass: string; textClass: string; dotClass: string }> = {
  low: {
    label: 'Tranquilo',
    bgClass: 'bg-emerald-500/10',
    textClass: 'text-emerald-600',
    dotClass: 'bg-emerald-500',
  },
  medium: {
    label: 'Moderado',
    bgClass: 'bg-amber-500/10',
    textClass: 'text-amber-600',
    dotClass: 'bg-amber-500',
  },
  high: {
    label: 'Lotado',
    bgClass: 'bg-red-500/10',
    textClass: 'text-red-600',
    dotClass: 'bg-red-500',
  },
};

export function QueueStatusBadge({ status, peopleWaiting, showPulse = true, size = 'md' }: QueueStatusBadgeProps) {
  const config = statusConfig[status];
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const dotSizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full font-medium',
        config.bgClass,
        config.textClass,
        sizeClasses[size]
      )}
    >
      <span className="relative flex items-center justify-center">
        <span className={cn('rounded-full', config.dotClass, dotSizes[size])} />
        {showPulse && (
          <span
            className={cn(
              'absolute rounded-full animate-ping opacity-75',
              config.dotClass,
              dotSizes[size]
            )}
          />
        )}
      </span>
      <span>{config.label}</span>
      {typeof peopleWaiting === 'number' && (
        <span className="opacity-75">({peopleWaiting})</span>
      )}
    </div>
  );
}
