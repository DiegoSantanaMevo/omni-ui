import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { calculatePaginationRange } from './Pagination';

/**
 * Property-Based Tests for Pagination Range Calculation
 * 
 * **Validates: Requirements 19.10, 19.11, 23.5**
 * 
 * Feature: admin-ui-library, Property 5: Pagination Range Calculation
 */
describe('Pagination Range Calculation - Property-Based Tests', () => {
  /**
   * Property 5.1: First page is always included
   * 
   * For any valid pagination state, the range must include page 1
   */
  it('always includes first page', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          // Generate a valid currentPage
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!; // Non-null assertion since we know sample returns at least one value
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          expect(range).toContain(1);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.2: Last page is always included
   * 
   * For any valid pagination state, the range must include the last page
   */
  it('always includes last page', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          expect(range).toContain(totalPages);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.3: Current page is always included
   * 
   * For any valid pagination state, the range must include the current page
   */
  it('always includes current page', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          expect(range).toContain(currentPage);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.4: Sibling pages are included
   * 
   * All pages within siblingCount distance of current page must be included
   */
  it('includes all pages within siblingCount of current page', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          // Calculate expected sibling range
          const leftBound = Math.max(1, currentPage - siblingCount);
          const rightBound = Math.min(totalPages, currentPage + siblingCount);
          
          // All pages in sibling range should be included
          for (let page = leftBound; page <= rightBound; page++) {
            expect(range).toContain(page);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.5: Pages are in ascending order
   * 
   * All numeric pages in the range must be in ascending order
   */
  it('maintains ascending order of page numbers', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          // Extract numeric pages
          const numericPages = range.filter(item => typeof item === 'number') as number[];
          
          // Verify ascending order
          for (let i = 1; i < numericPages.length; i++) {
            expect(numericPages[i]!).toBeGreaterThan(numericPages[i - 1]!);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.6: Ellipses only for gaps > 1
   * 
   * Ellipses should only appear when there's a gap of 2 or more pages
   */
  it('uses ellipsis only for gaps of 2 or more pages', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          // Check gaps around ellipses
          for (let i = 0; i < range.length; i++) {
            if (range[i] === 'ellipsis') {
              // There should be numeric pages before and after
              const prevPage = range[i - 1];
              const nextPage = range[i + 1];
              
              if (typeof prevPage === 'number' && typeof nextPage === 'number') {
                // Gap should be at least 2
                expect(nextPage - prevPage).toBeGreaterThan(1);
              }
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.7: No duplicate pages
   * 
   * Each page number should appear at most once in the range
   */
  it('contains no duplicate page numbers', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          // Extract numeric pages
          const numericPages = range.filter(item => typeof item === 'number') as number[];
          
          // Check for duplicates
          const uniquePages = new Set(numericPages);
          expect(uniquePages.size).toBe(numericPages.length);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.8: All pages are within valid range
   * 
   * All numeric pages must be between 1 and totalPages
   */
  it('all page numbers are within valid range', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          // Extract numeric pages
          const numericPages = range.filter(item => typeof item === 'number') as number[];
          
          // All pages should be within bounds
          numericPages.forEach(page => {
            expect(page).toBeGreaterThanOrEqual(1);
            expect(page).toBeLessThanOrEqual(totalPages);
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.9: Small page counts show all pages
   * 
   * When totalPages is small enough, all pages should be shown without ellipses
   */
  it('shows all pages when totalPages is small', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 7 }),   // Small totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          // For small page counts, should show all pages
          const totalPageNumbers = siblingCount * 2 + 1;
          if (totalPages <= totalPageNumbers + 4) {
            // Should not contain ellipses
            expect(range).not.toContain('ellipsis');
            
            // Should contain all pages
            for (let page = 1; page <= totalPages; page++) {
              expect(range).toContain(page);
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5.10: Range length is reasonable
   * 
   * The range should not be excessively long
   */
  it('range length is reasonable', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }), // totalPages
        fc.integer({ min: 0, max: 5 }),   // siblingCount
        (totalPages, siblingCount) => {
          const currentPage = fc.sample(
            fc.integer({ min: 1, max: totalPages }),
            1
          )[0]!;
          
          const range = calculatePaginationRange(currentPage, totalPages, siblingCount);
          
          // Maximum expected length:
          // - First page: 1
          // - Left ellipsis: 1
          // - Sibling pages: siblingCount * 2 + 1
          // - Right ellipsis: 1
          // - Last page: 1
          const maxExpectedLength = 5 + (siblingCount * 2);
          
          // For small totalPages, length should be at most totalPages
          const expectedMaxLength = Math.min(maxExpectedLength, totalPages);
          
          expect(range.length).toBeLessThanOrEqual(expectedMaxLength);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Edge case: Single page
   */
  it('handles single page correctly', () => {
    const range = calculatePaginationRange(1, 1, 1);
    expect(range).toEqual([1]);
  });

  /**
   * Edge case: Two pages
   */
  it('handles two pages correctly', () => {
    const range1 = calculatePaginationRange(1, 2, 1);
    const range2 = calculatePaginationRange(2, 2, 1);
    
    expect(range1).toEqual([1, 2]);
    expect(range2).toEqual([1, 2]);
  });

  /**
   * Edge case: Current page at start
   */
  it('handles current page at start', () => {
    const range = calculatePaginationRange(1, 20, 1);
    
    expect(range).toContain(1);
    expect(range).toContain(2);
    expect(range).toContain(3);
    expect(range).toContain(20);
  });

  /**
   * Edge case: Current page at end
   */
  it('handles current page at end', () => {
    const range = calculatePaginationRange(20, 20, 1);
    
    expect(range).toContain(1);
    expect(range).toContain(18);
    expect(range).toContain(19);
    expect(range).toContain(20);
  });

  /**
   * Edge case: siblingCount of 0
   */
  it('handles siblingCount of 0', () => {
    const range = calculatePaginationRange(10, 20, 0);
    
    expect(range).toContain(1);
    expect(range).toContain(10);
    expect(range).toContain(20);
  });

  /**
   * Specific scenario: Middle page with siblingCount 1
   */
  it('handles middle page with siblingCount 1', () => {
    const range = calculatePaginationRange(10, 20, 1);
    
    expect(range).toContain(1);
    expect(range).toContain(9);
    expect(range).toContain(10);
    expect(range).toContain(11);
    expect(range).toContain(20);
    expect(range).toContain('ellipsis');
  });

  /**
   * Specific scenario: Middle page with siblingCount 2
   */
  it('handles middle page with siblingCount 2', () => {
    const range = calculatePaginationRange(10, 20, 2);
    
    expect(range).toContain(1);
    expect(range).toContain(8);
    expect(range).toContain(9);
    expect(range).toContain(10);
    expect(range).toContain(11);
    expect(range).toContain(12);
    expect(range).toContain(20);
  });
});
