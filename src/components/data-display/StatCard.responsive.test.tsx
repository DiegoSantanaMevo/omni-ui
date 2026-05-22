import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatCard } from './StatCard';

/**
 * Responsive behavior tests for StatCard component.
 * Validates: Requirements 5.9, 25.4
 *
 * Requirement 25.4: FOR StatCard, THE Admin_UI_Library SHALL stack content vertically on mobile devices
 */
describe('StatCard - Responsive Behavior', () => {
  describe('Vertical Stacking (Mobile Layout)', () => {
    it('uses flex-col to stack content vertically on all viewports', () => {
      const { container } = render(<StatCard title="Revenue" value="R$ 1.000" />);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('flex', 'flex-col');
    });

    it('applies gap spacing between stacked elements', () => {
      const { container } = render(<StatCard title="Revenue" value="R$ 1.000" />);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('gap-3');
    });

    it('stacks header, value, and trend vertically', () => {
      const { container } = render(
        <StatCard
          title="Sales"
          value="500"
          trend="up"
          trendLabel="+12%"
          icon={<span data-testid="icon">📊</span>}
        />
      );
      const card = container.firstChild as HTMLElement;
      // Should have 3 children: header row, value, trend row
      expect(card.children.length).toBe(3);
    });
  });

  describe('Responsive Layout Classes', () => {
    it('applies padding for comfortable touch targets', () => {
      const { container } = render(<StatCard title="Revenue" value="R$ 1.000" />);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('p-5');
    });

    it('applies rounded corners for modern card appearance', () => {
      const { container } = render(<StatCard title="Revenue" value="R$ 1.000" />);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('rounded-xl');
    });

    it('uses border for visual separation', () => {
      const { container } = render(<StatCard title="Revenue" value="R$ 1.000" />);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('border');
    });
  });

  describe('Text Readability on Mobile', () => {
    it('uses readable font size for title', () => {
      render(<StatCard title="Revenue" value="R$ 1.000" />);
      const title = screen.getByText('Revenue');
      expect(title).toHaveClass('text-sm');
    });

    it('uses large font size for value to be prominent', () => {
      render(<StatCard title="Revenue" value="R$ 1.000" />);
      const value = screen.getByText('R$ 1.000');
      expect(value).toHaveClass('text-2xl', 'font-bold');
    });

    it('applies truncate to title for overflow on narrow containers', () => {
      render(<StatCard title="Very Long Revenue Title" value="R$ 1.000" />);
      const title = screen.getByText('Very Long Revenue Title');
      expect(title).toHaveClass('truncate');
    });

    it('uses tabular-nums for consistent number alignment', () => {
      render(<StatCard title="Revenue" value="R$ 1.000" />);
      const value = screen.getByText('R$ 1.000');
      expect(value).toHaveClass('tabular-nums');
    });
  });

  describe('Adapts to Parent Container Width', () => {
    it('renders correctly within a narrow container (320px)', () => {
      const { container } = render(
        <div style={{ width: '320px' }}>
          <StatCard title="Revenue" value="R$ 1.000" trend="up" trendLabel="+8%" />
        </div>
      );
      const card = container.querySelector('[role="figure"]') as HTMLElement;
      // flex-col layout adapts to any container width
      expect(card).toHaveClass('flex', 'flex-col');
      expect(screen.getByText('Revenue')).toBeInTheDocument();
      expect(screen.getByText('R$ 1.000')).toBeInTheDocument();
      expect(screen.getByText('+8%')).toBeInTheDocument();
    });

    it('renders correctly within a wide container (1200px)', () => {
      const { container } = render(
        <div style={{ width: '1200px' }}>
          <StatCard title="Revenue" value="R$ 1.000" variant="success" />
        </div>
      );
      const card = container.querySelector('[role="figure"]') as HTMLElement;
      expect(card).toHaveClass('flex', 'flex-col');
      expect(screen.getByText('Revenue')).toBeInTheDocument();
      expect(screen.getByText('R$ 1.000')).toBeInTheDocument();
    });

    it('icon does not shrink on narrow containers', () => {
      render(
        <StatCard
          title="Revenue"
          value="R$ 1.000"
          icon={<span data-testid="stat-icon">💰</span>}
        />
      );
      const iconWrapper = screen.getByTestId('stat-icon').parentElement;
      expect(iconWrapper).toHaveClass('flex-shrink-0');
    });
  });
});
