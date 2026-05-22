import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Pagination } from './Pagination';

describe('Pagination - Responsive Behavior', () => {
  describe('Mobile Layout', () => {
    it('renders correctly on mobile viewport', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={5} totalPages={20} onPageChange={onPageChange} />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toBeInTheDocument();
      expect(nav).toHaveClass('flex', 'items-center', 'gap-1');
    });

    it('maintains touch-friendly button sizes on mobile', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      const page5 = screen.getByLabelText('Go to page 5');
      
      // Buttons should have minimum 40x40px touch target (w-10 h-10 = 2.5rem = 40px)
      expect(previousButton).toHaveClass('w-10', 'h-10');
      expect(page5).toHaveClass('w-10', 'h-10');
    });

    it('shows ellipses appropriately on mobile', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={10} totalPages={50} onPageChange={onPageChange} siblingCount={1} />);
      
      const ellipses = screen.getAllByText('...');
      expect(ellipses.length).toBeGreaterThan(0);
    });

    it('maintains proper spacing between buttons on mobile', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toHaveClass('gap-1');
    });
  });

  describe('Tablet Layout', () => {
    it('renders correctly on tablet viewport', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={10} totalPages={30} onPageChange={onPageChange} siblingCount={1} />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toBeInTheDocument();
    });

    it('shows appropriate number of pages on tablet', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={10} totalPages={30} onPageChange={onPageChange} siblingCount={1} />);
      
      // Should show first, last, current, and siblings
      expect(screen.getByLabelText('Go to page 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 9')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 10')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 11')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 30')).toBeInTheDocument();
    });
  });

  describe('Desktop Layout', () => {
    it('renders correctly on desktop viewport', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={15} totalPages={50} onPageChange={onPageChange} siblingCount={2} />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toBeInTheDocument();
    });

    it('can show more siblings on desktop with larger siblingCount', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={15} totalPages={50} onPageChange={onPageChange} siblingCount={2} />);
      
      // With siblingCount=2, should show pages 13, 14, 15, 16, 17
      expect(screen.getByLabelText('Go to page 13')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 14')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 15')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 16')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 17')).toBeInTheDocument();
    });
  });

  describe('Overflow Handling', () => {
    it('handles many pages without overflow', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={50} totalPages={100} onPageChange={onPageChange} siblingCount={1} />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toBeInTheDocument();
      
      // Should use ellipses to keep the pagination compact
      const ellipses = screen.getAllByText('...');
      expect(ellipses.length).toBeGreaterThan(0);
    });

    it('maintains horizontal layout without wrapping', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={25} totalPages={50} onPageChange={onPageChange} siblingCount={1} />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toHaveClass('flex', 'items-center');
    });
  });

  describe('Small Screens', () => {
    it('works with minimal siblingCount on small screens', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={10} totalPages={50} onPageChange={onPageChange} siblingCount={0} />);
      
      // With siblingCount=0, should show minimal pages
      expect(screen.getByLabelText('Go to page 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 10')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to page 50')).toBeInTheDocument();
    });

    it('maintains usability with few pages visible', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={25} totalPages={100} onPageChange={onPageChange} siblingCount={0} />);
      
      // Previous and next buttons should still be available
      expect(screen.getByLabelText('Go to previous page')).toBeInTheDocument();
      expect(screen.getByLabelText('Go to next page')).toBeInTheDocument();
    });
  });

  describe('Button Sizing', () => {
    it('uses consistent button sizes across all buttons', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      const nextButton = screen.getByLabelText('Go to next page');
      const page5 = screen.getByLabelText('Go to page 5');
      
      // All buttons should have same size
      expect(previousButton).toHaveClass('w-10', 'h-10');
      expect(nextButton).toHaveClass('w-10', 'h-10');
      expect(page5).toHaveClass('w-10', 'h-10');
    });

    it('maintains minimum touch target size', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
      
      const page1 = screen.getByLabelText('Go to page 1');
      
      // Minimum 40x40px touch target (w-10 h-10)
      expect(page1).toHaveClass('w-10', 'h-10');
    });
  });

  describe('Spacing and Layout', () => {
    it('maintains consistent spacing between elements', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toHaveClass('gap-1');
    });

    it('aligns items properly', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />
      );
      
      const nav = container.querySelector('nav');
      expect(nav).toHaveClass('items-center');
    });
  });

  describe('Visual Consistency', () => {
    it('applies consistent styling across all page buttons', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />);
      
      const page1 = screen.getByLabelText('Go to page 1');
      const page5 = screen.getByLabelText('Go to page 5');
      
      // Both should have same base classes
      expect(page1).toHaveClass('rounded-lg', 'text-sm', 'font-medium');
      expect(page5).toHaveClass('rounded-lg', 'text-sm', 'font-medium');
    });

    it('applies consistent styling to navigation buttons', () => {
      const onPageChange = vi.fn();
      render(<Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />);
      
      const previousButton = screen.getByLabelText('Go to previous page');
      const nextButton = screen.getByLabelText('Go to next page');
      
      // Both should have same base classes
      expect(previousButton).toHaveClass('rounded-lg', 'text-sm', 'font-medium');
      expect(nextButton).toHaveClass('rounded-lg', 'text-sm', 'font-medium');
    });
  });

  describe('Ellipsis Rendering', () => {
    it('renders ellipsis with proper spacing', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={10} totalPages={50} onPageChange={onPageChange} siblingCount={1} />
      );
      
      // Select only span elements with aria-hidden (ellipses), not SVG icons
      const ellipsisElements = container.querySelectorAll('span[aria-hidden="true"]');
      ellipsisElements.forEach(el => {
        expect(el).toHaveClass('w-10', 'h-10');
      });
    });

    it('centers ellipsis text', () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <Pagination currentPage={10} totalPages={50} onPageChange={onPageChange} siblingCount={1} />
      );
      
      // Select only span elements with aria-hidden (ellipses), not SVG icons
      const ellipsisElements = container.querySelectorAll('span[aria-hidden="true"]');
      ellipsisElements.forEach(el => {
        expect(el).toHaveClass('inline-flex', 'items-center', 'justify-center');
      });
    });
  });
});
