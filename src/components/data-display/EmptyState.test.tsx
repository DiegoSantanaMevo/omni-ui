import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders title', () => {
    render(<EmptyState title="No data found" />);
    expect(screen.getByText('No data found')).toBeInTheDocument();
  });

  it('renders description when provided', () => {
    render(<EmptyState title="Empty" description="Nothing to show here." />);
    expect(screen.getByText('Nothing to show here.')).toBeInTheDocument();
  });

  it('does not render description when omitted', () => {
    render(<EmptyState title="Empty" />);
    expect(screen.queryByRole('paragraph')).toBeNull();
  });

  it('renders icon when provided', () => {
    render(<EmptyState title="Empty" icon={<span data-testid="icon">📭</span>} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('renders action button when action prop provided', () => {
    const handleClick = vi.fn();
    render(<EmptyState title="Empty" action={{ label: 'Retry', onClick: handleClick }} />);
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  it('calls action.onClick when button is clicked', () => {
    const handleClick = vi.fn();
    render(<EmptyState title="Empty" action={{ label: 'Retry', onClick: handleClick }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not render action button when action prop is omitted', () => {
    render(<EmptyState title="Empty" />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('applies custom className', () => {
    const { container } = render(<EmptyState title="Empty" className="custom-class" />);
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('has accessible role and label', () => {
    render(<EmptyState title="No items" />);
    expect(screen.getByRole('status', { name: 'No items' })).toBeInTheDocument();
  });
});
