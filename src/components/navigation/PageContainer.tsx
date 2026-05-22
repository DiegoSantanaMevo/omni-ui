import React from 'react';
import { cn } from '@/utils/cn';

/**
 * Props for the PageContainer component
 */
export interface PageContainerProps {
  /** Page content */
  children: React.ReactNode;
  /**
   * Maximum width constraint for the content area.
   * Accepts any valid CSS max-width value or a preset.
   * @default '1200px'
   */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' | (string & {});
  /**
   * Whether to apply responsive horizontal padding.
   * @default true
   */
  padding?: boolean;
  /** Additional CSS classes applied to the outer wrapper */
  className?: string;
}

const maxWidthPresets: Record<string, string> = {
  sm:   'max-w-screen-sm',
  md:   'max-w-screen-md',
  lg:   'max-w-screen-lg',
  xl:   'max-w-screen-xl',
  '2xl':'max-w-screen-2xl',
  full: 'max-w-full',
};

/**
 * PageContainer provides a centered, max-width-constrained wrapper for page-level layouts.
 *
 * @example
 * ```tsx
 * <PageContainer maxWidth="xl" padding>
 *   <h1>Page Title</h1>
 *   <DataTable ... />
 * </PageContainer>
 * ```
 */
export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  maxWidth = '1200px',
  padding = true,
  className,
}) => {
  const isPreset = maxWidth in maxWidthPresets;

  return (
    <div
      className={cn(
        'w-full mx-auto',
        isPreset ? maxWidthPresets[maxWidth] : undefined,
        padding && 'px-4 sm:px-6 lg:px-8',
        className
      )}
      style={!isPreset ? { maxWidth } : undefined}
    >
      {children}
    </div>
  );
};

PageContainer.displayName = 'PageContainer';
