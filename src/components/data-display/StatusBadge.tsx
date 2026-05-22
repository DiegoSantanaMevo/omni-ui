import React from 'react';
import { cn } from '@/utils/cn';

/**
 * Status variant types for the StatusBadge component
 */
export type StatusVariant = 'success' | 'warning' | 'info' | 'error' | 'neutral';

/**
 * Size variants for the StatusBadge component
 */
export type StatusSize = 'sm' | 'md' | 'lg';

/**
 * Props for the StatusBadge component
 */
export interface StatusBadgeProps {
  /**
   * Visual variant determining the color scheme
   * - success: Green background with animated pulse dot
   * - warning: Amber background with animated pulse dot
   * - info: Blue background with animated pulse dot
   * - error: Red background with animated pulse dot
   * - neutral: Gray background with animated pulse dot
   */
  variant: StatusVariant;
  
  /**
   * Text label displayed in the badge
   */
  label: string;
  
  /**
   * Size of the badge
   * - sm: Small size with compact padding
   * - md: Medium size (default)
   * - lg: Large size with generous padding
   * @default 'md'
   */
  size?: StatusSize;
  
  /**
   * Additional CSS classes to apply to the badge
   */
  className?: string;
  
  /**
   * Whether to show the animated pulse dot
   * @default true
   */
  showPulseDot?: boolean;
}

/**
 * StatusBadge component for displaying colored status indicators with animated pulse dots
 * 
 * @example
 * ```tsx
 * <StatusBadge variant="success" label="Active" />
 * <StatusBadge variant="warning" label="Pending" size="lg" />
 * <StatusBadge variant="error" label="Failed" size="sm" />
 * ```
 * 
 * **Validates: Requirements 4.1-4.8**
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({
  variant,
  label,
  size = 'md',
  className,
  showPulseDot = true,
}) => {
  // Variant color mappings using design tokens
  const variantClasses: Record<StatusVariant, string> = {
    success: 'bg-green-100 text-green-800 border-green-200',
    warning: 'bg-amber-100 text-amber-800 border-amber-200',
    info: 'bg-blue-100 text-blue-800 border-blue-200',
    error: 'bg-red-100 text-red-800 border-red-200',
    neutral: 'bg-gray-100 text-gray-800 border-gray-200',
  };
  
  // Pulse dot color mappings
  const dotColorClasses: Record<StatusVariant, string> = {
    success: 'bg-green-500',
    warning: 'bg-amber-500',
    info: 'bg-blue-500',
    error: 'bg-red-500',
    neutral: 'bg-gray-500',
  };
  
  // Size mappings for badge padding and font size
  const sizeClasses: Record<StatusSize, { badge: string; dot: string; text: string }> = {
    sm: {
      badge: 'px-2 py-0.5 gap-1',
      dot: 'w-1.5 h-1.5',
      text: 'text-xs',
    },
    md: {
      badge: 'px-2.5 py-1 gap-1.5',
      dot: 'w-2 h-2',
      text: 'text-sm',
    },
    lg: {
      badge: 'px-3 py-1.5 gap-2',
      dot: 'w-2.5 h-2.5',
      text: 'text-base',
    },
  };
  
  // Get ARIA label for screen readers
  const getAriaLabel = (): string => {
    const statusText = variant.charAt(0).toUpperCase() + variant.slice(1);
    return `${statusText} status: ${label}`;
  };
  
  const { badge: badgePadding, dot: dotSize, text: textSize } = sizeClasses[size];
  
  return (
    <span
      className={cn(
        // Base styles
        'inline-flex items-center rounded-full border font-medium',
        // Variant colors
        variantClasses[variant],
        // Size styles
        badgePadding,
        textSize,
        // Custom classes
        className
      )}
      role="status"
      aria-label={getAriaLabel()}
    >
      {/* Animated pulse dot */}
      {showPulseDot && (
        <span
          className={cn(
            'rounded-full',
            dotColorClasses[variant],
            dotSize,
            'animate-[pulse-dot_2s_cubic-bezier(0.4,0,0.6,1)_infinite]'
          )}
          aria-hidden="true"
        />
      )}
      
      {/* Label text */}
      <span>{label}</span>
    </span>
  );
};

StatusBadge.displayName = 'StatusBadge';
