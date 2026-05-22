import React from 'react';
import { cn } from '@/utils/cn';

/**
 * Visual variant for a timeline event dot
 */
export type TimelineVariant = 'success' | 'warning' | 'info' | 'error' | 'neutral';

/**
 * A single event in the timeline
 */
export interface TimelineItem {
  /** Unique identifier for the item */
  id: string;
  /** Event timestamp */
  timestamp: Date | string;
  /** Short event title */
  title: string;
  /** Optional longer description */
  description?: string;
  /**
   * Dot color variant
   * @default 'neutral'
   */
  variant?: TimelineVariant;
}

/**
 * Props for the Timeline component
 */
export interface TimelineProps {
  /** Ordered or unordered list of timeline events */
  items: TimelineItem[];
  /** Additional CSS classes */
  className?: string;
}

const dotColors: Record<TimelineVariant, string> = {
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  info:    'bg-blue-500',
  error:   'bg-red-500',
  neutral: 'bg-gray-400',
};

function formatTimestamp(ts: Date | string): string {
  const date = ts instanceof Date ? ts : new Date(ts);
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function sortChronological(items: TimelineItem[]): TimelineItem[] {
  return [...items].sort((a, b) => {
    const dateA = a.timestamp instanceof Date ? a.timestamp : new Date(a.timestamp);
    const dateB = b.timestamp instanceof Date ? b.timestamp : new Date(b.timestamp);
    return dateB.getTime() - dateA.getTime(); // newest first
  });
}

/**
 * Timeline component for rendering a chronological sequence of events.
 * Items are sorted newest-first automatically.
 *
 * @example
 * ```tsx
 * <Timeline
 *   items={[
 *     { id: '1', timestamp: new Date(), title: 'Approved', variant: 'success' },
 *     { id: '2', timestamp: '2024-01-15T10:00:00', title: 'Submitted', variant: 'info', description: 'Seller submitted for review.' },
 *   ]}
 * />
 * ```
 */
export const Timeline: React.FC<TimelineProps> = ({ items, className }) => {
  const sorted = sortChronological(items);

  return (
    <ol className={cn('relative', className)} aria-label="Timeline">
      {sorted.map((item, index) => {
        const variant = item.variant ?? 'neutral';
        const isLast = index === sorted.length - 1;

        return (
          <li key={item.id} className="flex gap-4 pb-6 last:pb-0">
            {/* Dot + connector line */}
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'w-3 h-3 rounded-full flex-shrink-0 mt-1',
                  dotColors[variant]
                )}
                aria-hidden="true"
              />
              {!isLast && (
                <span className="w-px flex-1 bg-gray-200 mt-1" aria-hidden="true" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <span className="text-sm font-semibold text-gray-900">{item.title}</span>
                <time
                  className="text-xs text-gray-400 flex-shrink-0"
                  dateTime={
                    item.timestamp instanceof Date
                      ? item.timestamp.toISOString()
                      : item.timestamp
                  }
                >
                  {formatTimestamp(item.timestamp)}
                </time>
              </div>
              {item.description && (
                <p className="mt-0.5 text-sm text-gray-500">{item.description}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

Timeline.displayName = 'Timeline';
