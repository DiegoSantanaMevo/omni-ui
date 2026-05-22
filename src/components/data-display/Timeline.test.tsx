import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Timeline, type TimelineItem } from './Timeline';

const items: TimelineItem[] = [
  { id: '1', timestamp: '2024-01-01T10:00:00', title: 'Created', variant: 'info' },
  { id: '2', timestamp: '2024-01-03T12:00:00', title: 'Approved', variant: 'success' },
  { id: '3', timestamp: '2024-01-02T08:00:00', title: 'Under Review', variant: 'warning' },
];

describe('Timeline', () => {
  it('renders all items', () => {
    render(<Timeline items={items} />);
    expect(screen.getByText('Created')).toBeInTheDocument();
    expect(screen.getByText('Approved')).toBeInTheDocument();
    expect(screen.getByText('Under Review')).toBeInTheDocument();
  });

  it('sorts items newest first (chronological order)', () => {
    render(<Timeline items={items} />);
    const titles = screen.getAllByRole('listitem').map((li) =>
      li.querySelector('span.text-sm.font-semibold')?.textContent
    );
    // Approved (Jan 3) → Under Review (Jan 2) → Created (Jan 1)
    expect(titles).toEqual(['Approved', 'Under Review', 'Created']);
  });

  it('renders description when provided', () => {
    render(
      <Timeline
        items={[{ id: '1', timestamp: '2024-01-01', title: 'Test', description: 'Event detail' }]}
      />
    );
    expect(screen.getByText('Event detail')).toBeInTheDocument();
  });

  it('does not render description paragraph when omitted', () => {
    render(<Timeline items={[{ id: '1', timestamp: '2024-01-01', title: 'Test' }]} />);
    expect(screen.queryByRole('paragraph')).toBeNull();
  });

  it('renders with Date object timestamps', () => {
    render(
      <Timeline
        items={[{ id: '1', timestamp: new Date('2024-06-15T10:30:00'), title: 'Date Object' }]}
      />
    );
    expect(screen.getByText('Date Object')).toBeInTheDocument();
  });

  it('renders an accessible list', () => {
    render(<Timeline items={items} />);
    expect(screen.getByRole('list', { name: 'Timeline' })).toBeInTheDocument();
  });

  it('renders time elements with dateTime attribute', () => {
    const { container } = render(
      <Timeline items={[{ id: '1', timestamp: '2024-01-15T10:00:00', title: 'Event' }]} />
    );
    const timeEl = container.querySelector('time');
    expect(timeEl).toHaveAttribute('dateTime', '2024-01-15T10:00:00');
  });

  it('applies custom className', () => {
    const { container } = render(<Timeline items={items} className="my-timeline" />);
    expect(container.firstChild).toHaveClass('my-timeline');
  });

  it('renders empty list without crashing', () => {
    const { container } = render(<Timeline items={[]} />);
    expect(container.querySelector('ol')).toBeInTheDocument();
  });

  describe('chronological sorting', () => {
    it('sorts unsorted items newest first', () => {
      const unsorted: TimelineItem[] = [
        { id: 'a', timestamp: '2024-03-01', title: 'March' },
        { id: 'b', timestamp: '2024-01-01', title: 'January' },
        { id: 'c', timestamp: '2024-02-01', title: 'February' },
      ];
      render(<Timeline items={unsorted} />);
      const titles = screen.getAllByRole('listitem').map((li) =>
        li.querySelector('span.text-sm.font-semibold')?.textContent
      );
      expect(titles).toEqual(['March', 'February', 'January']);
    });

    it('does not mutate the original items array', () => {
      const original = [...items];
      render(<Timeline items={items} />);
      expect(items).toEqual(original);
    });
  });
});
