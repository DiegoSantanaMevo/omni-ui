import React from 'react';
import { cn } from '@/utils/cn';

/**
 * Action button configuration for EmptyState
 */
export interface EmptyStateAction {
  /** Button label text */
  label: string;
  /** Callback when the action button is clicked */
  onClick: () => void;
}

/**
 * Props for the EmptyState component
 */
export interface EmptyStateProps {
  /** Primary heading for the empty state */
  title: string;
  /** Supporting description text */
  description?: string;
  /** Icon element displayed above the title */
  icon?: React.ReactNode;
  /** Optional call-to-action button */
  action?: EmptyStateAction;
  /** Additional CSS classes */
  className?: string;
}

/**
 * EmptyState component for displaying placeholder content when no data is available.
 *
 * @example
 * ```tsx
 * <EmptyState
 *   title="No suggestions found"
 *   description="There are no pending suggestions to review."
 *   icon={<InboxIcon className="w-12 h-12" />}
 *   action={{ label: 'Refresh', onClick: handleRefresh }}
 * />
 * ```
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
  className,
}) => (
  <div
    className={cn(
      'flex flex-col items-center justify-center py-16 px-4 text-center',
      className
    )}
    role="status"
    aria-label={title}
  >
    {icon && (
      <div className="mb-4 text-gray-400" aria-hidden="true">
        {icon}
      </div>
    )}

    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>

    {description && (
      <p className="text-sm text-gray-500 max-w-sm mb-6">{description}</p>
    )}

    {action && (
      <button
        onClick={action.onClick}
        className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
      >
        {action.label}
      </button>
    )}
  </div>
);

EmptyState.displayName = 'EmptyState';
