import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Pagination, calculatePaginationRange } from './Pagination';

describe('Pagination', () => {
  describe('Rendering', () => {
    it('renders pagination controls', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={10} onPageChange={onPageChange} />);
      
      expect(screen.getByRole('navigation', { name: 'Pagination navigation' })).toBeInTheDocument();
      expect(screen.getByLabelText('Go to previous page')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to next page')).toBeInTheDocument();
    });

    it('renders page numbers', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      expect(screen.getByLabelText('Go to page 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 2')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 3')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 4')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 5')).toBeInTheDocument();
    });

    it('renders ellipses for large page counts', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={5} totalPages={20} onPageChange={onPageChange} siblingCount={1} />);
      
      const ellipses = screen.getAllByText('...');
      expect(ellipses.length).toBeGreaterThan(0);
    });

    it('applies custom className to container', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination 
          currentPage={1} 
          totalPages={5} 
          onPageChange={onPageChange}
          className="custom-class"
        />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toHaveClass('custom-class');
    });
  });

  describe('Active State', () => {
    it('applies active styles to current page', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const activePage = screen.getByLabelText('Go to page 3');
      expect(activePage).toHaveClass('bg-primary-500', 'text-white');
      expect(activePage).toHaveAttribute('aria-current', 'page');
    });

    it('applies inactive styles to non-current pages', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const page1 = screen.getByLabelText('Go to page 1');
      const page2 = screen.getByLabelText('Go to page 2');
      
      expect(page1).toHaveClass('text-gray-700');
      expect(page2).toHaveClass('text-gray-700');
      expect(page1).not.toHaveAttribute('aria-current');
    });

    it('updates active state when currentPage prop changes', () => {
      const onPageChange = vi.fn();
      const { rerender } = render(
        <Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />
      );
      
      let activePage = screen.getByLabelText('Go to page 1');
      expect(activePage).toHaveClass('bg-primary-500');
      
      rerender(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      activePage = screen.getByLabelText('Go to page 3');
      expect(activePage).toHaveClass('bg-primary-500');
    });
  });

  describe('Page Navigation', () => {
    it('calls onPageChange when a page number is clicked', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      const page3 = screen.getByLabelText('Go to page 3');
      fireEvent.click(page3);
      
      expect(onPageChange).toHaveBeenCalledWith(3);
      expect(onPageChange).toHaveBeenCalledTimes(1);
    });

    it('calls onPageChange when previous button is clicked', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      fireEvent.click(previousButton);
      
      expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it('calls onPageChange when next button is clicked', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const nextButton = screen.getByLabelText('Go to next page');
      fireEvent.click(nextButton);
      
      expect(onPageChange).toHaveBeenCalledWith(4);
    });

    it('does not call onPageChange when clicking current page', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const currentPage = screen.getByLabelText('Go to page 3');
      fireEvent.click(currentPage);
      
      expect(onPageChange).not.toHaveBeenCalled();
    });
  });

  describe('Previous Button', () => {
    it('disables previous button when on first page', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      expect(previousButton).toBeDisabled();
      expect(previousButton).toHaveClass('text-gray-300', 'cursor-not-allowed');
    });

    it('enables previous button when not on first page', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      expect(previousButton).not.toBeDisabled();
      expect(previousButton).toHaveClass('text-gray-700');
    });

    it('does not call onPageChange when previous button is disabled', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      fireEvent.click(previousButton);
      
      expect(onPageChange).not.toHaveBeenCalled();
    });
  });

  describe('Next Button', () => {
    it('disables next button when on last page', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={5} totalPages={5} onPageChange={onPageChange} />);
      
      const nextButton = screen.getByLabelText('Go to next page');
      expect(nextButton).toBeDisabled();
      expect(nextButton).toHaveClass('text-gray-300', 'cursor-not-allowed');
    });

    it('enables next button when not on last page', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const nextButton = screen.getByLabelText('Go to next page');
      expect(nextButton).not.toBeDisabled();
      expect(nextButton).toHaveClass('text-gray-700');
    });

    it('does not call onPageChange when next button is disabled', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={5} totalPages={5} onPageChange={onPageChange} />);
      
      const nextButton = screen.getByLabelText('Go to next page');
      fireEvent.click(nextButton);
      
      expect(onPageChange).not.toHaveBeenCalled();
    });
  });

  describe('Keyboard Navigation', () => {
    it('navigates to previous page with ArrowLeft', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const page3 = screen.getByLabelText('Go to page 3');
      page3.focus();
      
      fireEvent.keyDown(page3, { key: 'ArrowLeft' });
      
      expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it('navigates to next page with ArrowRight', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const page3 = screen.getByLabelText('Go to page 3');
      page3.focus();
      
      fireEvent.keyDown(page3, { key: 'ArrowRight' });
      
      expect(onPageChange).toHaveBeenCalledWith(4);
    });

    it('navigates to first page with Home key', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const page3 = screen.getByLabelText('Go to page 3');
      page3.focus();
      
      fireEvent.keyDown(page3, { key: 'Home' });
      
      expect(onPageChange).toHaveBeenCalledWith(1);
    });

    it('navigates to last page with End key', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const page3 = screen.getByLabelText('Go to page 3');
      page3.focus();
      
      fireEvent.keyDown(page3, { key: 'End' });
      
      expect(onPageChange).toHaveBeenCalledWith(5);
    });

    it('does not navigate beyond first page with ArrowLeft', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      const page1 = screen.getByLabelText('Go to page 1');
      page1.focus();
      
      fireEvent.keyDown(page1, { key: 'ArrowLeft' });
      
      expect(onPageChange).not.toHaveBeenCalled();
    });

    it('does not navigate beyond last page with ArrowRight', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={5} totalPages={5} onPageChange={onPageChange} />);
      
      const page5 = screen.getByLabelText('Go to page 5');
      page5.focus();
      
      fireEvent.keyDown(page5, { key: 'ArrowRight' });
      
      expect(onPageChange).not.toHaveBeenCalled();
    });

    it('does not trigger navigation for other keys', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const page3 = screen.getByLabelText('Go to page 3');
      page3.focus();
      
      fireEvent.keyDown(page3, { key: 'Enter' });
      fireEvent.keyDown(page3, { key: 'Space' });
      fireEvent.keyDown(page3, { key: 'a' });
      
      expect(onPageChange).not.toHaveBeenCalled();
    });
  });

  describe('Disabled State', () => {
    it('disables all buttons when disabled prop is true', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} disabled />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      const nextButton = screen.getByLabelText('Go to next page');
      const page1 = screen.getByLabelText('Go to page 1');
      
      expect(previousButton).toBeDisabled();
      expect(nextButton).toBeDisabled();
      expect(page1).toBeDisabled();
    });

    it('does not call onPageChange when disabled', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} disabled />);
      
      const page1 = screen.getByLabelText('Go to page 1');
      fireEvent.click(page1);
      
      expect(onPageChange).not.toHaveBeenCalled();
    });

    it('applies disabled styles to all buttons', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} disabled />);
      
      const page1 = screen.getByLabelText('Go to page 1');
      expect(page1).toHaveClass('text-gray-300', 'cursor-not-allowed');
    });
  });

  describe('Sibling Count', () => {
    it('respects siblingCount prop', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={10} totalPages={20} onPageChange={onPageChange} siblingCount={2} />);
      
      // With siblingCount=2, should show pages 8, 9, 10, 11, 12 around current page 10
      expect(screen.getByLabelText('Go to page 8')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 9')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 10')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 11')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 12')).toBeInTheDocument();
    });

    it('uses default siblingCount of 1 when not provided', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={10} totalPages={20} onPageChange={onPageChange} />);
      
      // With default siblingCount=1, should show pages 9, 10, 11 around current page 10
      expect(screen.getByLabelText('Go to page 9')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 10')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 11')).toBeInTheDocument();
    });
  });

  describe('ARIA Attributes', () => {
    it('has role="navigation" on container', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      const nav = screen.getByRole('navigation');
      expect(nav).toBeInTheDocument();
    });

    it('has aria-label on navigation', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      const nav = screen.getByRole('navigation');
      expect(nav).toHaveAttribute('aria-label', 'Pagination navigation');
    });

    it('has aria-label on previous button', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={2} totalPages={5} onPageChange={onPageChange} />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      expect(previousButton).toBeInTheDocument();
    });

    it('has aria-label on next button', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={2} totalPages={5} onPageChange={onPageChange} />);
      
      const nextButton = screen.getByLabelText('Go to next page');
      expect(nextButton).toBeInTheDocument();
    });

    it('has aria-label on page buttons', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      expect(screen.getByLabelText('Go to page 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 2')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 3')).toBeInTheDocument();
    });

    it('sets aria-current="page" on active page', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
      
      const activePage = screen.getByLabelText('Go to page 3');
      expect(activePage).toHaveAttribute('aria-current', 'page');
    });

    it('sets aria-hidden="true" on ellipses', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={10} totalPages={20} onPageChange={onPageChange} siblingCount={1} />
      );
      
      const ellipses = container.querySelectorAll('[aria-hidden="true"]');
      expect(ellipses.length).toBeGreaterThan(0);
    });
  });

  describe('Focus Management', () => {
    it('applies focus ring styles', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      const page1 = screen.getByLabelText('Go to page 1');
      expect(page1).toHaveClass('focus:outline-none', 'focus:ring-2', 'focus:ring-primary-500');
    });
  });

  describe('Edge Cases', () => {
    it('handles single page', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={1} onPageChange={onPageChange} />);
      
      expect(screen.getByLabelText('Go to page 1')).toBeInTheDocument();
      
      const previousButton = screen.getByLabelText('Go to previous page');
      const nextButton = screen.getByLabelText('Go to next page');
      
      expect(previousButton).toBeDisabled();
      expect(nextButton).toBeDisabled();
    });

    it('handles two pages', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={2} onPageChange={onPageChange} />);
      
      expect(screen.getByLabelText('Go to page 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 2')).toBeInTheDocument();
    });

    it('handles very large page counts', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={50} totalPages={100} onPageChange={onPageChange} siblingCount={1} />);
      
      expect(screen.getByLabelText('Go to page 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 50')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 100')).toBeInTheDocument();
    });

    it('handles currentPage at start', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={20} onPageChange={onPageChange} siblingCount={1} />);
      
      expect(screen.getByLabelText('Go to page 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 2')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 3')).toBeInTheDocument();
    });

    it('handles currentPage at end', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={20} totalPages={20} onPageChange={onPageChange} siblingCount={1} />);
      
      expect(screen.getByLabelText('Go to page 18')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 19')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 20')).toBeInTheDocument();
    });
  });
});

describe('calculatePaginationRange', () => {
  describe('Small Page Counts', () => {
    it('shows all pages when totalPages <= 7', () => {
      const range = calculatePaginationRange(1, 5, 1);
      expect(range).toEqual([1, 2, 3, 4, 5]);
    });

    it('shows all pages for 7 pages', () => {
      const range = calculatePaginationRange(4, 7, 1);
      expect(range).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });
  });

  describe('Ellipses Logic', () => {
    it('shows right ellipsis when current page is near start', () => {
      const range = calculatePaginationRange(2, 20, 1);
      expect(range).toContain('ellipsis');
      expect(range).toContain(1);
      expect(range).toContain(20);
    });

    it('shows left ellipsis when current page is near end', () => {
      const range = calculatePaginationRange(19, 20, 1);
      expect(range).toContain('ellipsis');
      expect(range).toContain(1);
      expect(range).toContain(20);
    });

    it('shows both ellipses when current page is in middle', () => {
      const range = calculatePaginationRange(10, 20, 1);
      const ellipsisCount = range.filter(item => item === 'ellipsis').length;
      expect(ellipsisCount).toBe(2);
      expect(range).toContain(1);
      expect(range).toContain(20);
    });
  });

  describe('Sibling Count', () => {
    it('respects siblingCount parameter', () => {
      const range = calculatePaginationRange(10, 20, 2);
      expect(range).toContain(8);
      expect(range).toContain(9);
      expect(range).toContain(10);
      expect(range).toContain(11);
      expect(range).toContain(12);
    });

    it('uses default siblingCount of 1', () => {
      const range = calculatePaginationRange(10, 20);
      expect(range).toContain(9);
      expect(range).toContain(10);
      expect(range).toContain(11);
    });

    it('handles siblingCount of 0', () => {
      const range = calculatePaginationRange(10, 20, 0);
      expect(range).toContain(10);
      // Should only show current page, first, last, and ellipses
    });
  });

  describe('Invariants', () => {
    it('always includes first page', () => {
      const range1 = calculatePaginationRange(10, 20, 1);
      const range2 = calculatePaginationRange(1, 20, 1);
      const range3 = calculatePaginationRange(20, 20, 1);
      
      expect(range1).toContain(1);
      expect(range2).toContain(1);
      expect(range3).toContain(1);
    });

    it('always includes last page', () => {
      const range1 = calculatePaginationRange(10, 20, 1);
      const range2 = calculatePaginationRange(1, 20, 1);
      const range3 = calculatePaginationRange(20, 20, 1);
      
      expect(range1).toContain(20);
      expect(range2).toContain(20);
      expect(range3).toContain(20);
    });

    it('always includes current page', () => {
      const range1 = calculatePaginationRange(10, 20, 1);
      const range2 = calculatePaginationRange(5, 20, 1);
      const range3 = calculatePaginationRange(15, 20, 1);
      
      expect(range1).toContain(10);
      expect(range2).toContain(5);
      expect(range3).toContain(15);
    });

    it('maintains ascending order', () => {
      const range = calculatePaginationRange(10, 20, 1);
      const numericPages = range.filter(item => typeof item === 'number') as number[];
      
      for (let i = 1; i < numericPages.length; i++) {
        expect(numericPages[i]).toBeGreaterThan(numericPages[i - 1]);
      }
    });
  });

  describe('Edge Cases', () => {
    it('handles single page', () => {
      const range = calculatePaginationRange(1, 1, 1);
      expect(range).toEqual([1]);
    });

    it('handles two pages', () => {
      const range = calculatePaginationRange(1, 2, 1);
      expect(range).toEqual([1, 2]);
    });

    it('handles currentPage at boundary', () => {
      const range1 = calculatePaginationRange(1, 20, 1);
      const range2 = calculatePaginationRange(20, 20, 1);
      
      expect(range1).toContain(1);
      expect(range2).toContain(20);
    });
  });
});
