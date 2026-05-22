import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatCard } from './StatCard';

describe('StatCard', () => {
  it('renders title and value', () => {
    render(<StatCard title="Revenue" value="R$ 1.000" />);
    expect(screen.getByText('Revenue')).toBeInTheDocument();
    expect(screen.getByText('R$ 1.000')).toBeInTheDocument();
  });

  it('renders numeric value', () => {
    render(<StatCard title="Count" value={42} />);
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('renders icon when provided', () => {
    render(
      <StatCard title="Sales" value="100" icon={<span data-testid="icon">💰</span>} />
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('does not render trend section when trend is omitted', () => {
    const { container } = render(<StatCard title="X" value="0" />);
    expect(container.querySelector('svg[aria-label]')).toBeNull();
  });

  it('renders trend up with label', () => {
    render(<StatCard title="X" value="0" trend="up" trendLabel="+10%" />);
    expect(screen.getByText('+10%')).toBeInTheDocument();
  });

  it('renders trend down with label', () => {
    render(<StatCard title="X" value="0" trend="down" trendLabel="-5 orders" />);
    expect(screen.getByText('-5 orders')).toBeInTheDocument();
  });

  it('renders trend without label', () => {
    const { container } = render(<StatCard title="X" value="0" trend="neutral" />);
    // trend icon should still be rendered
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<StatCard title="X" value="0" className="my-card" />);
    expect(container.firstChild).toHaveClass('my-card');
  });

  it('has accessible role and label', () => {
    render(<StatCard title="Revenue" value="500" />);
    expect(screen.getByRole('figure', { name: 'Revenue: 500' })).toBeInTheDocument();
  });

  describe('variants', () => {
    const variants = ['default', 'success', 'warning', 'error', 'info'] as const;
    variants.forEach((variant) => {
      it(`renders ${variant} variant without error`, () => {
        const { container } = render(
          <StatCard title="Test" value="1" variant={variant} />
        );
        expect(container.firstChild).toBeTruthy();
      });
    });
  });
});
