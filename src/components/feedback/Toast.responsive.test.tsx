import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToastProvider, useToast } from './Toast';

// Helper component to trigger toasts programmatically
const ToastTrigger: React.FC<{
  onMount?: (toast: ReturnType<typeof useToast>) => void;
}> = ({ onMount }) => {
  const toast = useToast();

  React.useEffect(() => {
    if (onMount) {
      onMount(toast);
    }
  }, [onMount, toast]);

  return (
    <div>
      <button onClick={() => toast.success('Success message')}>Success</button>
      <button onClick={() => toast.error('Error message')}>Error</button>
      <button onClick={() => toast.info('Info message')}>Info</button>
      <button onClick={() => toast.warning('Warning message')}>Warning</button>
    </div>
  );
};

describe('Toast - Positioning on mobile and desktop', () => {
  describe('Fixed positioning (Requirement 12.8)', () => {
    it('toast container uses fixed positioning to stay visible during scroll', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      const container = toast.closest('[class*="fixed"]');

      expect(container).toHaveClass('fixed');
    });

    it('toast container is positioned in top-right corner of viewport', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      const container = toast.parentElement?.parentElement;

      expect(container).toHaveClass('fixed');
      expect(container).toHaveClass('top-4');
      expect(container).toHaveClass('right-4');
    });

    it('toast container has high z-index to appear above other content', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      const container = toast.parentElement?.parentElement;

      expect(container).toHaveClass('z-50');
    });
  });

  describe('Toast stacking with spacing (Requirement 12.9)', () => {
    it('stacks multiple toasts vertically using flex-col-reverse', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));
      fireEvent.click(screen.getByText('Error'));
      fireEvent.click(screen.getByText('Info'));

      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(3);

      // Container uses flex-col-reverse for stacking order
      const container = toasts[0].parentElement?.parentElement;
      expect(container).toHaveClass('flex');
      expect(container).toHaveClass('flex-col-reverse');
    });

    it('applies spacing between stacked toasts via marginBottom', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));
      fireEvent.click(screen.getByText('Error'));
      fireEvent.click(screen.getByText('Info'));

      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(3);

      // Toasts with index > 0 should have marginBottom for spacing
      // Since flex-col-reverse is used, the visual order is reversed
      const hasSpacing = toasts.some(
        (toast) => toast.style.marginBottom === '0.75rem'
      );
      expect(hasSpacing).toBe(true);
    });

    it('aligns toasts to the end (right side) of the container', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      const container = toast.parentElement?.parentElement;

      expect(container).toHaveClass('items-end');
    });
  });

  describe('Responsive classes for mobile', () => {
    it('toast has max-w-sm to constrain width on all viewports', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      expect(toast).toHaveClass('max-w-sm');
    });

    it('toast uses w-full to fill available width on mobile', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      expect(toast).toHaveClass('w-full');
    });

    it('container uses pointer-events-none to avoid blocking page interaction', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      const container = toast.parentElement?.parentElement;

      expect(container).toHaveClass('pointer-events-none');
    });

    it('individual toast wrapper re-enables pointer events for interaction', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      const toastWrapper = toast.parentElement;

      expect(toastWrapper).toHaveClass('pointer-events-auto');
    });
  });

  describe('Desktop layout', () => {
    it('toast container positions correctly for desktop viewport', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));

      const toast = screen.getByRole('alert');
      const container = toast.parentElement?.parentElement;

      // On desktop, the container is fixed to top-right with spacing
      expect(container).toHaveClass('fixed', 'top-4', 'right-4');
    });

    it('multiple toasts stack without overlapping on desktop', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Success'));
      fireEvent.click(screen.getByText('Error'));
      fireEvent.click(screen.getByText('Warning'));

      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(3);

      // Each toast is in its own wrapper div
      const wrappers = toasts.map((t) => t.parentElement);
      const uniqueWrappers = new Set(wrappers);
      expect(uniqueWrappers.size).toBe(3);
    });
  });
});
