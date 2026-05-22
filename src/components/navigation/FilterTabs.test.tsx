import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterTabs, type TabItem } from './FilterTabs';

describe('FilterTabs', () => {
  const mockTabs: TabItem[] = [
    { label: 'All', value: 'all', count: 42 },
    { label: 'Active', value: 'active', count: 28 },
    { label: 'Pending', value: 'pending', count: 14 },
  ];

  describe('Rendering', () => {
    it('renders all tabs', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      expect(screen.getByText('All')).toBeInTheDocument();
      expect(screen.getByText('Active')).toBeInTheDocument();
      expect(screen.getByText('Pending')).toBeInTheDocument();
    });

    it('renders count badges when provided', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      expect(screen.getByText('42')).toBeInTheDocument();
      expect(screen.getByText('28')).toBeInTheDocument();
      expect(screen.getByText('14')).toBeInTheDocument();
    });

    it('does not render count badge when count is undefined', () => {
      const tabsWithoutCounts: TabItem[] = [
        { label: 'All', value: 'all' },
        { label: 'Active', value: 'active' },
      ];
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={tabsWithoutCounts} activeTab="all" onTabChange={onTabChange} />);
      
      const badges = screen.queryAllByLabelText(/items/);
      expect(badges).toHaveLength(0);
    });

    it('renders count badge with zero value', () => {
      const tabsWithZero: TabItem[] = [
        { label: 'All', value: 'all', count: 0 },
      ];
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={tabsWithZero} activeTab="all" onTabChange={onTabChange} />);
      
      expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('applies custom className to container', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <FilterTabs 
          tabs={mockTabs} 
          activeTab="all" 
          onTabChange={onTabChange}
          className="custom-class"
        />
      );
      
      const tablist = container.querySelector('[role="tablist"]');
      expect(tablist).toHaveClass('custom-class');
    });
  });

  describe('Active State', () => {
    it('applies active styles to the active tab', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="active" onTabChange={onTabChange} />);
      
      const activeButton = screen.getByRole('tab', { name: /Active/ });
      expect(activeButton).toHaveClass('bg-primary-500', 'text-white');
    });

    it('applies inactive styles to non-active tabs', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="active" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      expect(allButton).toHaveClass('bg-gray-100', 'text-gray-700');
    });

    it('updates active state when activeTab prop changes', () => {
      const onTabChange = vi.fn();
      const { rerender } = render(
        <FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />
      );
      
      let activeButton = screen.getByRole('tab', { name: /All/ });
      expect(activeButton).toHaveClass('bg-primary-500');
      
      rerender(<FilterTabs tabs={mockTabs} activeTab="pending" onTabChange={onTabChange} />);
      
      activeButton = screen.getByRole('tab', { name: /Pending/ });
      expect(activeButton).toHaveClass('bg-primary-500');
    });
  });

  describe('Tab Selection', () => {
    it('calls onTabChange when a tab is clicked', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const activeButton = screen.getByRole('tab', { name: /Active/ });
      fireEvent.click(activeButton);
      
      expect(onTabChange).toHaveBeenCalledWith('active');
      expect(onTabChange).toHaveBeenCalledTimes(1);
    });

    it('calls onTabChange with correct value for each tab', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      fireEvent.click(screen.getByRole('tab', { name: /All/ }));
      expect(onTabChange).toHaveBeenCalledWith('all');
      
      fireEvent.click(screen.getByRole('tab', { name: /Active/ }));
      expect(onTabChange).toHaveBeenCalledWith('active');
      
      fireEvent.click(screen.getByRole('tab', { name: /Pending/ }));
      expect(onTabChange).toHaveBeenCalledWith('pending');
    });
  });

  describe('Keyboard Navigation', () => {
    it('navigates to next tab with ArrowRight', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      allButton.focus();
      
      fireEvent.keyDown(allButton, { key: 'ArrowRight' });
      
      expect(onTabChange).toHaveBeenCalledWith('active');
    });

    it('navigates to previous tab with ArrowLeft', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="active" onTabChange={onTabChange} />);
      
      const activeButton = screen.getByRole('tab', { name: /Active/ });
      activeButton.focus();
      
      fireEvent.keyDown(activeButton, { key: 'ArrowLeft' });
      
      expect(onTabChange).toHaveBeenCalledWith('all');
    });

    it('wraps to first tab when ArrowRight is pressed on last tab', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="pending" onTabChange={onTabChange} />);
      
      const pendingButton = screen.getByRole('tab', { name: /Pending/ });
      pendingButton.focus();
      
      fireEvent.keyDown(pendingButton, { key: 'ArrowRight' });
      
      expect(onTabChange).toHaveBeenCalledWith('all');
    });

    it('wraps to last tab when ArrowLeft is pressed on first tab', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      allButton.focus();
      
      fireEvent.keyDown(allButton, { key: 'ArrowLeft' });
      
      expect(onTabChange).toHaveBeenCalledWith('pending');
    });

    it('navigates to first tab with Home key', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="pending" onTabChange={onTabChange} />);
      
      const pendingButton = screen.getByRole('tab', { name: /Pending/ });
      pendingButton.focus();
      
      fireEvent.keyDown(pendingButton, { key: 'Home' });
      
      expect(onTabChange).toHaveBeenCalledWith('all');
    });

    it('navigates to last tab with End key', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      allButton.focus();
      
      fireEvent.keyDown(allButton, { key: 'End' });
      
      expect(onTabChange).toHaveBeenCalledWith('pending');
    });

    it('does not trigger navigation for other keys', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      allButton.focus();
      
      fireEvent.keyDown(allButton, { key: 'Enter' });
      fireEvent.keyDown(allButton, { key: 'Space' });
      fireEvent.keyDown(allButton, { key: 'a' });
      
      expect(onTabChange).not.toHaveBeenCalled();
    });

    it('focuses the correct tab element after keyboard navigation', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      const activeButton = screen.getByRole('tab', { name: /Active/ });
      
      allButton.focus();
      expect(document.activeElement).toBe(allButton);
      
      fireEvent.keyDown(allButton, { key: 'ArrowRight' });
      expect(document.activeElement).toBe(activeButton);
    });
  });

  describe('ARIA Attributes', () => {
    it('has role="tablist" on container', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const tablist = screen.getByRole('tablist');
      expect(tablist).toBeInTheDocument();
    });

    it('has aria-label on tablist', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const tablist = screen.getByRole('tablist');
      expect(tablist).toHaveAttribute('aria-label', 'Filter tabs');
    });

    it('has role="tab" on each tab button', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(3);
    });

    it('sets aria-selected="true" on active tab', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="active" onTabChange={onTabChange} />);
      
      const activeButton = screen.getByRole('tab', { name: /Active/ });
      expect(activeButton).toHaveAttribute('aria-selected', 'true');
    });

    it('sets aria-selected="false" on inactive tabs', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="active" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      const pendingButton = screen.getByRole('tab', { name: /Pending/ });
      
      expect(allButton).toHaveAttribute('aria-selected', 'false');
      expect(pendingButton).toHaveAttribute('aria-selected', 'false');
    });

    it('sets aria-controls attribute on each tab', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      const activeButton = screen.getByRole('tab', { name: /Active/ });
      const pendingButton = screen.getByRole('tab', { name: /Pending/ });
      
      expect(allButton).toHaveAttribute('aria-controls', 'tabpanel-all');
      expect(activeButton).toHaveAttribute('aria-controls', 'tabpanel-active');
      expect(pendingButton).toHaveAttribute('aria-controls', 'tabpanel-pending');
    });

    it('sets tabIndex=0 on active tab', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="active" onTabChange={onTabChange} />);
      
      const activeButton = screen.getByRole('tab', { name: /Active/ });
      expect(activeButton).toHaveAttribute('tabIndex', '0');
    });

    it('sets tabIndex=-1 on inactive tabs', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="active" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      const pendingButton = screen.getByRole('tab', { name: /Pending/ });
      
      expect(allButton).toHaveAttribute('tabIndex', '-1');
      expect(pendingButton).toHaveAttribute('tabIndex', '-1');
    });

    it('includes aria-label on count badges', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      expect(screen.getByLabelText('42 items')).toBeInTheDocument();
      expect(screen.getByLabelText('28 items')).toBeInTheDocument();
      expect(screen.getByLabelText('14 items')).toBeInTheDocument();
    });
  });

  describe('Focus Management', () => {
    it('applies focus ring styles', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const allButton = screen.getByRole('tab', { name: /All/ });
      expect(allButton).toHaveClass('focus:outline-none', 'focus:ring-2', 'focus:ring-primary-500');
    });
  });

  describe('Count Badge Styling', () => {
    it('applies active badge styles to count in active tab', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const countBadge = screen.getByLabelText('42 items');
      expect(countBadge).toHaveClass('bg-primary-600', 'text-white');
    });

    it('applies inactive badge styles to count in inactive tabs', () => {
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />);
      
      const countBadge = screen.getByLabelText('28 items');
      expect(countBadge).toHaveClass('bg-gray-200', 'text-gray-700');
    });
  });

  describe('Edge Cases', () => {
    it('handles single tab', () => {
      const singleTab: TabItem[] = [{ label: 'Only', value: 'only', count: 1 }];
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={singleTab} activeTab="only" onTabChange={onTabChange} />);
      
      expect(screen.getByText('Only')).toBeInTheDocument();
    });

    it('handles empty tabs array gracefully', () => {
      const onTabChange = vi.fn();
      const { container } = render(<FilterTabs tabs={[]} activeTab="" onTabChange={onTabChange} />);
      
      const tablist = container.querySelector('[role="tablist"]');
      expect(tablist).toBeInTheDocument();
      expect(screen.queryAllByRole('tab')).toHaveLength(0);
    });

    it('handles very long tab labels', () => {
      const longLabelTabs: TabItem[] = [
        { label: 'This is a very long tab label that might wrap', value: 'long', count: 99 },
      ];
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={longLabelTabs} activeTab="long" onTabChange={onTabChange} />);
      
      expect(screen.getByText('This is a very long tab label that might wrap')).toBeInTheDocument();
    });

    it('handles large count numbers', () => {
      const largeCounts: TabItem[] = [
        { label: 'All', value: 'all', count: 999999 },
      ];
      const onTabChange = vi.fn();
      render(<FilterTabs tabs={largeCounts} activeTab="all" onTabChange={onTabChange} />);
      
      expect(screen.getByText('999999')).toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('applies flex-wrap for responsive wrapping', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />
      );
      
      const tablist = container.querySelector('[role="tablist"]');
      expect(tablist).toHaveClass('flex', 'flex-wrap');
    });
  });

  describe('Snapshot Tests', () => {
    it('matches snapshot with counts', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <FilterTabs tabs={mockTabs} activeTab="all" onTabChange={onTabChange} />
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot without counts', () => {
      const tabsWithoutCounts: TabItem[] = [
        { label: 'All', value: 'all' },
        { label: 'Active', value: 'active' },
      ];
      const onTabChange = vi.fn();
      const { container } = render(
        <FilterTabs tabs={tabsWithoutCounts} activeTab="all" onTabChange={onTabChange} />
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with different active tab', () => {
      const onTabChange = vi.fn();
      const { container } = render(
        <FilterTabs tabs={mockTabs} activeTab="pending" onTabChange={onTabChange} />
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
