import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from './StatusBadge';

describe('StatusBadge', () => {
  describe('Rendering', () => {
    it('renders with label text', () => {
      render(<StatusBadge variant="success" label="Active" />);
      expect(screen.getByText('Active')).toBeInTheDocument();
    });

    it('renders with role="status" for accessibility', () => {
      render(<StatusBadge variant="success" label="Active" />);
      const badge = screen.getByRole('status');
      expect(badge).toBeInTheDocument();
    });

    it('includes descriptive aria-label for screen readers', () => {
      render(<StatusBadge variant="success" label="Active" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveAttribute('aria-label', 'Success status: Active');
    });

    it('renders pulse dot by default', () => {
      const { container } = render(<StatusBadge variant="success" label="Active" />);
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot).toBeInTheDocument();
    });

    it('hides pulse dot when showPulseDot is false', () => {
      const { container } = render(
        <StatusBadge variant="success" label="Active" showPulseDot={false} />
      );
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot).not.toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('applies success variant styles', () => {
      render(<StatusBadge variant="success" label="Active" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('bg-green-100', 'text-green-800', 'border-green-200');
    });

    it('applies warning variant styles', () => {
      render(<StatusBadge variant="warning" label="Pending" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('bg-amber-100', 'text-amber-800', 'border-amber-200');
    });

    it('applies info variant styles', () => {
      render(<StatusBadge variant="info" label="Processing" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('bg-blue-100', 'text-blue-800', 'border-blue-200');
    });

    it('applies error variant styles', () => {
      render(<StatusBadge variant="error" label="Failed" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('bg-red-100', 'text-red-800', 'border-red-200');
    });

    it('applies neutral variant styles', () => {
      render(<StatusBadge variant="neutral" label="Draft" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('bg-gray-100', 'text-gray-800', 'border-gray-200');
    });
  });

  describe('Sizes', () => {
    it('applies small size styles', () => {
      render(<StatusBadge variant="success" label="Active" size="sm" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('px-2', 'py-0.5', 'gap-1', 'text-xs');
    });

    it('applies medium size styles by default', () => {
      render(<StatusBadge variant="success" label="Active" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('px-2.5', 'py-1', 'gap-1.5', 'text-sm');
    });

    it('applies medium size styles explicitly', () => {
      render(<StatusBadge variant="success" label="Active" size="md" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('px-2.5', 'py-1', 'gap-1.5', 'text-sm');
    });

    it('applies large size styles', () => {
      render(<StatusBadge variant="success" label="Active" size="lg" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('px-3', 'py-1.5', 'gap-2', 'text-base');
    });
  });

  describe('Pulse Dot Colors', () => {
    it('renders green pulse dot for success variant', () => {
      const { container } = render(<StatusBadge variant="success" label="Active" />);
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot).toHaveClass('bg-green-500');
    });

    it('renders amber pulse dot for warning variant', () => {
      const { container } = render(<StatusBadge variant="warning" label="Pending" />);
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot).toHaveClass('bg-amber-500');
    });

    it('renders blue pulse dot for info variant', () => {
      const { container } = render(<StatusBadge variant="info" label="Processing" />);
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot).toHaveClass('bg-blue-500');
    });

    it('renders red pulse dot for error variant', () => {
      const { container } = render(<StatusBadge variant="error" label="Failed" />);
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot).toHaveClass('bg-red-500');
    });

    it('renders gray pulse dot for neutral variant', () => {
      const { container } = render(<StatusBadge variant="neutral" label="Draft" />);
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot).toHaveClass('bg-gray-500');
    });
  });

  describe('Pulse Dot Animation', () => {
    it('applies pulse animation to dot', () => {
      const { container } = render(<StatusBadge variant="success" label="Active" />);
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot?.className).toMatch(/animate-\[pulse-dot/);
    });
  });

  describe('Custom className', () => {
    it('applies custom className to badge', () => {
      render(<StatusBadge variant="success" label="Active" className="custom-class" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('custom-class');
    });

    it('preserves base classes when custom className is provided', () => {
      render(<StatusBadge variant="success" label="Active" className="custom-class" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveClass('inline-flex', 'items-center', 'rounded-full', 'custom-class');
    });
  });

  describe('Accessibility', () => {
    it('generates correct aria-label for success variant', () => {
      render(<StatusBadge variant="success" label="Active" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveAttribute('aria-label', 'Success status: Active');
    });

    it('generates correct aria-label for warning variant', () => {
      render(<StatusBadge variant="warning" label="Pending" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveAttribute('aria-label', 'Warning status: Pending');
    });

    it('generates correct aria-label for info variant', () => {
      render(<StatusBadge variant="info" label="Processing" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveAttribute('aria-label', 'Info status: Processing');
    });

    it('generates correct aria-label for error variant', () => {
      render(<StatusBadge variant="error" label="Failed" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveAttribute('aria-label', 'Error status: Failed');
    });

    it('generates correct aria-label for neutral variant', () => {
      render(<StatusBadge variant="neutral" label="Draft" />);
      const badge = screen.getByRole('status');
      expect(badge).toHaveAttribute('aria-label', 'Neutral status: Draft');
    });

    it('hides pulse dot from screen readers', () => {
      const { container } = render(<StatusBadge variant="success" label="Active" />);
      const pulseDot = container.querySelector('[aria-hidden="true"]');
      expect(pulseDot).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('Snapshot Tests', () => {
    it('matches snapshot for success variant', () => {
      const { container } = render(<StatusBadge variant="success" label="Active" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for warning variant', () => {
      const { container } = render(<StatusBadge variant="warning" label="Pending" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for info variant', () => {
      const { container } = render(<StatusBadge variant="info" label="Processing" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for error variant', () => {
      const { container } = render(<StatusBadge variant="error" label="Failed" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for neutral variant', () => {
      const { container } = render(<StatusBadge variant="neutral" label="Draft" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for small size', () => {
      const { container } = render(<StatusBadge variant="success" label="Active" size="sm" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for medium size', () => {
      const { container } = render(<StatusBadge variant="success" label="Active" size="md" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for large size', () => {
      const { container } = render(<StatusBadge variant="success" label="Active" size="lg" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot without pulse dot', () => {
      const { container } = render(
        <StatusBadge variant="success" label="Active" showPulseDot={false} />
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
