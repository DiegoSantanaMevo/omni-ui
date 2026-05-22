import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';

describe('EmptyState - Responsive Behavior', () => {
  describe('Centering', () => {
    it('centers content vertically and horizontally', () => {
      const { container } = render(<EmptyState title="No data" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('flex', 'flex-col', 'items-center', 'justify-center');
    });

    it('centers text content', () => {
      const { container } = render(<EmptyState title="No data" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('text-center');
    });
  });

  describe('Responsive Padding/Spacing', () => {
    it('applies vertical padding for spacing', () => {
      const { container } = render(<EmptyState title="No data" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('py-16');
    });

    it('applies horizontal padding for mobile readability', () => {
      const { container } = render(<EmptyState title="No data" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('px-4');
    });

    it('constrains description width for readability', () => {
      render(<EmptyState title="No data" description="A long description text" />);
      const description = screen.getByText('A long description text');
      expect(description).toHaveClass('max-w-sm');
    });
  });

  describe('Text Readability on Mobile (320px+)', () => {
    it('uses readable title font size', () => {
      render(<EmptyState title="No data" />);
      const title = screen.getByText('No data');
      expect(title).toHaveClass('text-lg');
    });

    it('uses readable description font size', () => {
      render(<EmptyState title="No data" description="Some description" />);
      const description = screen.getByText('Some description');
      expect(description).toHaveClass('text-sm');
    });

    it('applies appropriate font weight to title', () => {
      render(<EmptyState title="No data" />);
      const title = screen.getByText('No data');
      expect(title).toHaveClass('font-semibold');
    });
  });

  describe('Action Button Touch-Friendliness', () => {
    it('has touch-friendly padding on action button', () => {
      const handleClick = vi.fn();
      render(
        <EmptyState title="No data" action={{ label: 'Retry', onClick: handleClick }} />
      );
      const button = screen.getByRole('button', { name: 'Retry' });
      expect(button).toHaveClass('px-4', 'py-2');
    });

    it('has adequate text size on action button for mobile', () => {
      const handleClick = vi.fn();
      render(
        <EmptyState title="No data" action={{ label: 'Retry', onClick: handleClick }} />
      );
      const button = screen.getByRole('button', { name: 'Retry' });
      expect(button).toHaveClass('text-sm');
    });

    it('has rounded corners for modern touch UI', () => {
      const handleClick = vi.fn();
      render(
        <EmptyState title="No data" action={{ label: 'Retry', onClick: handleClick }} />
      );
      const button = screen.getByRole('button', { name: 'Retry' });
      expect(button).toHaveClass('rounded-lg');
    });

    it('has visible focus ring for accessibility', () => {
      const handleClick = vi.fn();
      render(
        <EmptyState title="No data" action={{ label: 'Retry', onClick: handleClick }} />
      );
      const button = screen.getByRole('button', { name: 'Retry' });
      expect(button).toHaveClass('focus:ring-2', 'focus:ring-offset-2');
    });
  });

  describe('Layout Flexibility', () => {
    it('adapts to parent container width', () => {
      const { container } = render(
        <div style={{ width: '320px' }}>
          <EmptyState title="No data" description="Description" />
        </div>
      );
      const wrapper = container.querySelector('[role="status"]') as HTMLElement;
      // Flex column layout adapts to any container width
      expect(wrapper).toHaveClass('flex', 'flex-col');
    });

    it('stacks elements vertically with icon, title, description, and action', () => {
      const handleClick = vi.fn();
      render(
        <EmptyState
          title="No data"
          description="Nothing here"
          icon={<span data-testid="icon">📭</span>}
          action={{ label: 'Retry', onClick: handleClick }}
        />
      );
      const wrapper = screen.getByRole('status');
      // Icon wrapper, title, description, button
      expect(wrapper.children.length).toBe(4);
    });
  });
});
