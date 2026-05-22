import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * Props for the Pagination component
 */
export interface PaginationProps {
  /**
   * Current page number (1-indexed)
   */
  currentPage: number;
  
  /**
   * Total number of pages
   */
  totalPages: number;
  
  /**
   * Callback invoked when page changes
   * @param page - The new page number (1-indexed)
   */
  onPageChange: (page: number) => void;
  
  /**
   * Number of pages shown around current page
   * @default 1
   */
  siblingCount?: number;
  
  /**
   * Whether to show first and last page buttons
   * @default true
   */
  showFirstLast?: boolean;
  
  /**
   * Whether pagination controls are disabled
   * @default false
   */
  disabled?: boolean;
  
  /**
   * Additional CSS classes to apply to the container
   */
  className?: string;
}

/**
 * Type for pagination range items
 */
type PaginationItem = number | 'ellipsis';

/**
 * Calculate the pagination range with smart ellipses
 * 
 * Algorithm:
 * 1. Always show first page, last page, current page
 * 2. Show siblingCount pages on each side of current
 * 3. Insert ellipsis for gaps > 1
 * 
 * @param currentPage - Current page (1-indexed)
 * @param totalPages - Total number of pages
 * @param siblingCount - Pages shown around current
 * @returns Array of page numbers and ellipsis markers
 */
export function calculatePaginationRange(
  currentPage: number,
  totalPages: number,
  siblingCount: number = 1
): PaginationItem[] {
  // Total page numbers to show (current + siblings on each side)
  const totalPageNumbers = siblingCount * 2 + 1;
  
  // If total pages fit within the range, show all pages
  // We need at least: first page + left ellipsis + siblings + right ellipsis + last page
  // That's: 1 + 1 + totalPageNumbers + 1 + 1 = totalPageNumbers + 4
  // But we should show all pages if they fit comfortably
  if (totalPages <= totalPageNumbers + 4) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  
  // Calculate left and right sibling indices
  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);
  
  // Determine if we should show left/right ellipsis
  // Show ellipsis only if there's a gap of more than 1 page
  const shouldShowLeftEllipsis = leftSiblingIndex > 2;
  const shouldShowRightEllipsis = rightSiblingIndex < totalPages - 1;
  
  const firstPageIndex = 1;
  const lastPageIndex = totalPages;
  
  // Case 1: No left ellipsis, show right ellipsis
  if (!shouldShowLeftEllipsis && shouldShowRightEllipsis) {
    const leftItemCount = Math.max(rightSiblingIndex, 1 + siblingCount * 2);
    const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
    return [...leftRange, 'ellipsis', lastPageIndex];
  }
  
  // Case 2: Show left ellipsis, no right ellipsis
  if (shouldShowLeftEllipsis && !shouldShowRightEllipsis) {
    const rightItemCount = Math.max(totalPages - leftSiblingIndex + 1, 1 + siblingCount * 2);
    const rightRange = Array.from(
      { length: rightItemCount },
      (_, i) => totalPages - rightItemCount + i + 1
    );
    return [firstPageIndex, 'ellipsis', ...rightRange];
  }
  
  // Case 3: Show both ellipses
  if (shouldShowLeftEllipsis && shouldShowRightEllipsis) {
    const middleRange = Array.from(
      { length: rightSiblingIndex - leftSiblingIndex + 1 },
      (_, i) => leftSiblingIndex + i
    );
    return [firstPageIndex, 'ellipsis', ...middleRange, 'ellipsis', lastPageIndex];
  }
  
  // Case 4: No ellipses (shouldn't reach here if logic is correct, but fallback)
  return Array.from({ length: totalPages }, (_, i) => i + 1);
}

/**
 * Pagination component for navigating large datasets with smart ellipses
 * 
 * @example
 * ```tsx
 * const [currentPage, setCurrentPage] = useState(1);
 * 
 * <Pagination
 *   currentPage={currentPage}
 *   totalPages={20}
 *   onPageChange={setCurrentPage}
 *   siblingCount={1}
 * />
 * ```
 * 
 * **Validates: Requirements 19.1-19.13**
 */
export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  disabled = false,
  className,
}) => {
  const paginationRef = useRef<(HTMLButtonElement | null)[]>([]);
  
  // Calculate pagination range
  const paginationRange = calculatePaginationRange(currentPage, totalPages, siblingCount);
  
  // Handle page change
  const handlePageChange = (page: number) => {
    if (disabled || page < 1 || page > totalPages || page === currentPage) {
      return;
    }
    onPageChange(page);
  };
  
  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    let targetPage: number | null = null;
    
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        targetPage = Math.max(1, currentPage - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        targetPage = Math.min(totalPages, currentPage + 1);
        break;
      case 'Home':
        event.preventDefault();
        targetPage = 1;
        break;
      case 'End':
        event.preventDefault();
        targetPage = totalPages;
        break;
      default:
        return;
    }
    
    if (targetPage !== null && targetPage !== currentPage) {
      handlePageChange(targetPage);
    }
  };
  
  // Check if previous button should be disabled
  const isPreviousDisabled = disabled || currentPage === 1;
  
  // Check if next button should be disabled
  const isNextDisabled = disabled || currentPage === totalPages;
  
  return (
    <nav
      className={cn('flex items-center gap-1', className)}
      role="navigation"
      aria-label="Pagination navigation"
    >
      {/* Previous button */}
      <button
        type="button"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={isPreviousDisabled}
        aria-label="Go to previous page"
        className={cn(
          'inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500',
          isPreviousDisabled
            ? 'text-gray-300 cursor-not-allowed'
            : 'text-gray-700 hover:bg-gray-100'
        )}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      {/* Page numbers */}
      {paginationRange.map((item, index) => {
        if (item === 'ellipsis') {
          return (
            <span
              key={`ellipsis-${index}`}
              className="inline-flex items-center justify-center w-10 h-10 text-gray-400"
              aria-hidden="true"
            >
              ...
            </span>
          );
        }
        
        const pageNumber = item as number;
        const isActive = pageNumber === currentPage;
        
        return (
          <button
            key={pageNumber}
            ref={(el) => {
              paginationRef.current[index] = el;
            }}
            type="button"
            onClick={() => handlePageChange(pageNumber)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            aria-label={`Go to page ${pageNumber}`}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium transition-colors',
              'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500',
              isActive
                ? 'bg-primary-500 text-white'
                : disabled
                ? 'text-gray-300 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            )}
          >
            {pageNumber}
          </button>
        );
      })}
      
      {/* Next button */}
      <button
        type="button"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={isNextDisabled}
        aria-label="Go to next page"
        className={cn(
          'inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500',
          isNextDisabled
            ? 'text-gray-300 cursor-not-allowed'
            : 'text-gray-700 hover:bg-gray-100'
        )}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </nav>
  );
};

Pagination.displayName = 'Pagination';
