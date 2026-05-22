import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Timeline, type TimelineItem } from './Timeline';

/**
 * Responsive behavior tests for Timeline component.
 * Validates: Requirements 6.4, 25.3
 *
 * The Timeline renders entries in chronological order with dots connected by a vertical line.
 * It should render vertically on all viewports and remain readable on mobile (320px+).
 */

const sampleItems: TimelineItem[] = [
  { id: '1', timestamp: '2024-01-03T12:00:00', title: 'Approved', variant: 'success', description: 'Order approved by admin' },
  { id: '2', timestamp: '2024-01-02T08:00:00', title: 'Under Review', variant: 'warning' },
  { id: '3', timestamp: '2024-01-01T10:00:00', title: 'Created', variant: 'info', description: 'Order was created in the system' },
];

describe('Timeline - Responsive Behavior', () => {
  describe('Vertical Layout on All Viewports', () => {
    it('renders as an ordered list (vertical by default)', () => {
      render(<Timeline items={sampleItems} />);
      const list = screen.getByRole('list', { name: 'Timeline' });
      expect(list.tagName).toBe('OL');
    });

    it('renders each item as a flex row with gap for dot + content', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const listItems = container.querySelectorAll('li');
      listItems.forEach((li) => {
        expect(li).toHaveClass('flex', 'gap-4');
      });
    });

    it('items stack vertically with bottom padding', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const listItems = container.querySelectorAll('li');
      // All items except last should have pb-6
      listItems.forEach((li, index) => {
        if (index < listItems.length - 1) {
          expect(li).toHaveClass('pb-6');
        }
      });
    });

    it('last item has no bottom padding (last:pb-0)', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const listItems = container.querySelectorAll('li');
      const lastItem = listItems[listItems.length - 1];
      expect(lastItem).toHaveClass('last:pb-0');
    });
  });

  describe('Timeline Dots and Connecting Line Visibility', () => {
    it('renders a dot for each timeline item', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const dots = container.querySelectorAll('span.w-3.h-3.rounded-full');
      expect(dots.length).toBe(sampleItems.length);
    });

    it('dots have flex-shrink-0 to prevent shrinking on narrow viewports', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const dots = container.querySelectorAll('span.w-3.h-3.rounded-full');
      dots.forEach((dot) => {
        expect(dot).toHaveClass('flex-shrink-0');
      });
    });

    it('renders connecting line between dots (except last item)', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const lines = container.querySelectorAll('span.w-px.bg-gray-200');
      // Should have lines for all items except the last one
      expect(lines.length).toBe(sampleItems.length - 1);
    });

    it('connecting line uses flex-1 to fill vertical space', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const lines = container.querySelectorAll('span.w-px.bg-gray-200');
      lines.forEach((line) => {
        expect(line).toHaveClass('flex-1');
      });
    });

    it('dot column uses flex-col to stack dot and line vertically', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const listItems = container.querySelectorAll('li');
      listItems.forEach((li) => {
        const dotColumn = li.querySelector('div.flex.flex-col.items-center');
        expect(dotColumn).not.toBeNull();
      });
    });
  });

  describe('Text Readability on Mobile (320px+)', () => {
    it('title uses readable font size (text-sm) and semibold weight', () => {
      render(<Timeline items={sampleItems} />);
      const title = screen.getByText('Approved');
      expect(title).toHaveClass('text-sm', 'font-semibold');
    });

    it('timestamp uses smaller font size (text-xs) for secondary info', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const timeElements = container.querySelectorAll('time');
      timeElements.forEach((time) => {
        expect(time).toHaveClass('text-xs');
      });
    });

    it('description uses readable font size (text-sm)', () => {
      render(<Timeline items={sampleItems} />);
      const description = screen.getByText('Order approved by admin');
      expect(description).toHaveClass('text-sm');
    });

    it('content area uses min-w-0 to prevent text overflow', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const contentAreas = container.querySelectorAll('div.flex-1.min-w-0');
      expect(contentAreas.length).toBe(sampleItems.length);
    });

    it('title and timestamp row uses flex-wrap for narrow viewports', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const headerRows = container.querySelectorAll('div.flex.items-baseline.justify-between.gap-2.flex-wrap');
      expect(headerRows.length).toBe(sampleItems.length);
    });

    it('timestamp has flex-shrink-0 to prevent truncation', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const timeElements = container.querySelectorAll('time');
      timeElements.forEach((time) => {
        expect(time).toHaveClass('flex-shrink-0');
      });
    });
  });

  describe('Adapts to Parent Container Width', () => {
    it('renders correctly within a narrow container (320px)', () => {
      const { container } = render(
        <div style={{ width: '320px' }}>
          <Timeline items={sampleItems} />
        </div>
      );
      const list = container.querySelector('ol');
      expect(list).toBeInTheDocument();
      expect(screen.getByText('Approved')).toBeInTheDocument();
      expect(screen.getByText('Under Review')).toBeInTheDocument();
      expect(screen.getByText('Created')).toBeInTheDocument();
    });

    it('renders correctly within a wide container (1200px)', () => {
      const { container } = render(
        <div style={{ width: '1200px' }}>
          <Timeline items={sampleItems} />
        </div>
      );
      const list = container.querySelector('ol');
      expect(list).toBeInTheDocument();
      expect(screen.getByText('Approved')).toBeInTheDocument();
      expect(screen.getByText('Order approved by admin')).toBeInTheDocument();
    });

    it('content area uses flex-1 to fill available width', () => {
      const { container } = render(<Timeline items={sampleItems} />);
      const contentAreas = container.querySelectorAll('div.flex-1.min-w-0');
      contentAreas.forEach((area) => {
        expect(area).toHaveClass('flex-1');
      });
    });

    it('renders with long text content without breaking layout', () => {
      const longItems: TimelineItem[] = [
        {
          id: '1',
          timestamp: '2024-01-01T10:00:00',
          title: 'This is a very long title that should wrap properly on narrow viewports',
          description: 'This is a very long description that contains a lot of text and should not break the timeline layout even on the narrowest mobile viewport of 320px width.',
          variant: 'info',
        },
      ];
      const { container } = render(
        <div style={{ width: '320px' }}>
          <Timeline items={longItems} />
        </div>
      );
      const list = container.querySelector('ol');
      expect(list).toBeInTheDocument();
      expect(screen.getByText(longItems[0].title)).toBeInTheDocument();
      expect(screen.getByText(longItems[0].description!)).toBeInTheDocument();
    });

    it('single item renders without connecting line', () => {
      const { container } = render(
        <Timeline items={[{ id: '1', timestamp: '2024-01-01', title: 'Only Event' }]} />
      );
      const lines = container.querySelectorAll('span.w-px.bg-gray-200');
      expect(lines.length).toBe(0);
    });
  });
});
