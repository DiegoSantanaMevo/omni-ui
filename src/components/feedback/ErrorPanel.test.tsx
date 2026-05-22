import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorPanel, type ErrorKind } from './ErrorPanel';

describe('ErrorPanel', () => {
  describe('default content per kind', () => {
    const kinds: { kind: ErrorKind; title: string; message: RegExp }[] = [
      {
        kind: 'not-found',
        title: 'Page Not Found',
        message: /does not exist/i,
      },
      {
        kind: 'forbidden',
        title: 'Access Denied',
        message: /permission/i,
      },
      {
        kind: 'server-error',
        title: 'Server Error',
        message: /something went wrong/i,
      },
      {
        kind: 'network-error',
        title: 'Connection Error',
        message: /unable to connect/i,
      },
    ];

    kinds.forEach(({ kind, title, message }) => {
      it(`renders correct default title for "${kind}"`, () => {
        render(<ErrorPanel kind={kind} />);
        expect(screen.getByText(title)).toBeInTheDocument();
      });

      it(`renders correct default message for "${kind}"`, () => {
        render(<ErrorPanel kind={kind} />);
        expect(screen.getByText(message)).toBeInTheDocument();
      });
    });
  });

  describe('custom overrides', () => {
    it('renders custom title when provided', () => {
      render(<ErrorPanel kind="not-found" title="SKU Missing" />);
      expect(screen.getByText('SKU Missing')).toBeInTheDocument();
      expect(screen.queryByText('Page Not Found')).toBeNull();
    });

    it('renders custom message when provided', () => {
      render(<ErrorPanel kind="not-found" message="This product was removed." />);
      expect(screen.getByText('This product was removed.')).toBeInTheDocument();
    });
  });

  describe('action button', () => {
    it('renders action button when action prop is provided', () => {
      render(<ErrorPanel kind="server-error" action={{ label: 'Retry', onClick: vi.fn() }} />);
      expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
    });

    it('calls action.onClick when button is clicked', () => {
      const onClick = vi.fn();
      render(<ErrorPanel kind="server-error" action={{ label: 'Retry', onClick }} />);
      fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('does not render button when action is omitted', () => {
      render(<ErrorPanel kind="not-found" />);
      expect(screen.queryByRole('button')).toBeNull();
    });
  });

  describe('accessibility', () => {
    it('has role="alert"', () => {
      render(<ErrorPanel kind="server-error" />);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('has aria-live="assertive"', () => {
      const { container } = render(<ErrorPanel kind="server-error" />);
      expect(container.firstChild).toHaveAttribute('aria-live', 'assertive');
    });
  });

  it('applies custom className', () => {
    const { container } = render(<ErrorPanel kind="not-found" className="my-panel" />);
    expect(container.firstChild).toHaveClass('my-panel');
  });
});
