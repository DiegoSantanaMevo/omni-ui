import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FilterTabs, type TabItem } from './FilterTabs';

describe('FilterTabs - Responsive Behavior', () => {
  const mockTabs: TabItem[] = [
    { label: 'All', value: 'all', count: 42 },
    { label: 'Active', value: 'active', count: 28 },
    { label: 'Pending', value: 'pending', count: 14 },
    { label: 'Completed', value: 'completed', count: 8 },
  ];

  describe('Mobile Layout', () => {
    it('applies flex-wrap class for wrapping on small screens', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />
      );
      
      const tablist = container.querySelector('[role="tablist"]');
      expect(tablist).toHaveClass('flex-wrap');
    });

    it('renders all tabs even on small viewports', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(4);
    });

    it('maintains proper spacing between wrapped tabs', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />
      );
      
      const tablist = container.querySelector('[role="tablist"]');
      expect(tablist).toHaveClass('gap-2');
    });
  });

  describe('Tablet Layout', () => {
    it('handles medium-width containers gracefully', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <div style={{ width: '768px' }}>
          <FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />
        </div>
      );
      
      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(4);
      tabs.forEach(tab => {
        expect(tab).toBeVisible();
      });
    });
  });

  describe('Desktop Layout', () => {
    it('handles wide containers gracefully', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <div style={{ width: '1200px' }}>
          <FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />
        </div>
      );
      
      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(4);
      tabs.forEach(tab => {
        expect(tab).toBeVisible();
      });
    });
  });

  describe('Many Tabs Wrapping', () => {
    it('wraps tabs when there are many items', () => {
      const manyTabs: TabItem[] = Array.from({ length: 10 }, (_, i) => ({
        label: `Tab ${i + 1}`,
        value: `tab-${i + 1}`,
        count: i + 1,
      }));
      
      const onTabChange = vi.fn();
      const { container } = render(
        <div style={{ width: '400px' }}>
          <FilterTabs tabs={manyTabs} activeTab="tab-1" onTabChange={onTabChange} />
        </div>
      );
      
      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(10);
    });
  });

  describe('Touch Interaction', () => {
    it('renders clickable buttons suitable for touch targets', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const tabs = screen.getAllByRole('tab');
      tabs.forEach(tab => {
        // Verify buttons have adequate padding for touch targets
        expect(tab).toHaveClass('px-4', 'py-2');
      });
    });
  });

  describe('Long Labels on Mobile', () => {
    it('handles long tab labels without breaking layout', () => {
      const longLabelTabs: TabItem[] = [
        { label: 'Very Long Tab Label That Might Wrap', value: 'long1', count: 99 },
        { label: 'Another Long Label', value: 'long2', count: 88 },
      ];
      
      const onTabChange = vi.fn();
      const { container } = render(
        <div style={{ width: '320px' }}>
          <FilterTabs tabs={longLabelTabs} activeTab="long1" onTabChange={onTabChange} />
        </div>
      );
      
      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(2);
      tabs.forEach(tab => {
        expect(tab).toBeVisible();
      });
    });
  });

  describe('Count Badges on Mobile', () => {
    it('renders count badges on mobile without breaking layout', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <div style={{ width: '320px' }}>
          <FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />
        </div>
      );
      
      expect(screen.getByText('42')).toBeInTheDocument();
      expect(screen.getByText('28')).toBeInTheDocument();
      expect(screen.getByText('14')).toBeInTheDocument();
      expect(screen.getByText('8')).toBeInTheDocument();
    });
  });
});
