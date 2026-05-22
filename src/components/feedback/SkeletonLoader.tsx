import React from 'react';
import { cn } from '../../utils';

/**
 * Props for the SkeletonLoader component
 */
export interface SkeletonLoaderProps {
  /**
   * Visual variant of the skeleton loader
   */
  variant: 'table' | 'card' | 'detail';
  
  /**
   * Number of skeleton rows to display (for table variant)
   * @default 3
   */
  rows?: number;
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * SkeletonBlock primitive component for creating skeleton elements
 */
export const SkeletonBlock: React.FC<{ className?: string }> = ({ className }) => (
  <div
    role="status"
    className={cn(
      'animate-pulse bg-gray-200 rounded',
      className
    )}
    aria-busy="true"
    aria-label="Loading"
  />
);

/**
 * SkeletonLoader component for displaying loading states
 * 
 * Provides visual feedback during data fetching with animated skeleton placeholders.
 * Supports table, card, and detail variants.
 * 
 * @example
 * ```tsx
 * <SkeletonLoader variant="table" rows={5} />
 * ```
 */
export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ 
  variant, 
  rows = 3,
  className 
}) => {
  switch (variant) {
    case 'table':
      return (
        <div className={cn('w-full', className)} aria-busy="true">
          {/* Table header skeleton */}
          <div className="mb-4 flex gap-4">
            <SkeletonBlock className="h-10 flex-1" />
            <SkeletonBlock className="h-10 flex-1" />
            <SkeletonBlock className="h-10 flex-1" />
            <SkeletonBlock className="h-10 w-20" />
          </div>
          
          {/* Table rows skeleton */}
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="mb-3 flex gap-4">
              <SkeletonBlock className="h-12 flex-1" />
              <SkeletonBlock className="h-12 flex-1" />
              <SkeletonBlock className="h-12 flex-1" />
              <SkeletonBlock className="h-12 w-20" />
            </div>
          ))}
        </div>
      );
      
    case 'card':
      return (
        <div className={cn('w-full max-w-sm', className)} aria-busy="true">
          <SkeletonBlock className="h-48 w-full mb-4" />
          <SkeletonBlock className="h-6 w-3/4 mb-2" />
          <SkeletonBlock className="h-4 w-full mb-2" />
          <SkeletonBlock className="h-4 w-5/6" />
        </div>
      );
      
    case 'detail':
      return (
        <div className={cn('w-full', className)} aria-busy="true">
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="mb-4 flex gap-4">
              <SkeletonBlock className="h-5 w-32" />
              <SkeletonBlock className="h-5 flex-1" />
            </div>
          ))}
        </div>
      );
      
    default:
      return null;
  }
};

SkeletonLoader.displayName = 'SkeletonLoader';
