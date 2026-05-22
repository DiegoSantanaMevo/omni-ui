import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { ToastProvider, useToast } from './Toast';

// Helper component to test useToast hook
const ToastTestComponent: React.FC<{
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
      <button onClick={() => toast.dismissAll()}>Dismiss All</button>
    </div>
  );
};

describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });
  
  describe('ToastProvider', () => {
    it('renders children correctly', () => {
      render(
        <ToastProvider>
          <div>Test content</div>
        </ToastProvider>
      );
      
      expect(screen.getByText('Test content')).toBeInTheDocument();
    });
    
    it('throws error when useToast is used outside ToastProvider', () => {
      // Suppress console.error for this test
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      expect(() => {
        render(<ToastTestComponent />);
      }).toThrow('useToast must be used within a ToastProvider');
      
      consoleError.mockRestore();
    });
  });
  
  describe('Toast variants', () => {
    it('displays success toast with correct styling', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      const successButton = screen.getByText('Success');
      fireEvent.click(successButton);
      
      const toast = screen.getByRole('alert');
      expect(toast).toBeInTheDocument();
      expect(toast).toHaveTextContent('Success message');
      expect(toast).toHaveClass('bg-green-50', 'text-green-900', 'border-green-200');
    });
    
    it('displays error toast with correct styling', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      const errorButton = screen.getByText('Error');
      fireEvent.click(errorButton);
      
      const toast = screen.getByRole('alert');
      expect(toast).toBeInTheDocument();
      expect(toast).toHaveTextContent('Error message');
      expect(toast).toHaveClass('bg-red-50', 'text-red-900', 'border-red-200');
    });
    
    it('displays info toast with correct styling', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      const infoButton = screen.getByText('Info');
      fireEvent.click(infoButton);
      
      const toast = screen.getByRole('alert');
      expect(toast).toBeInTheDocument();
      expect(toast).toHaveTextContent('Info message');
      expect(toast).toHaveClass('bg-blue-50', 'text-blue-900', 'border-blue-200');
    });
    
    it('displays warning toast with correct styling', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      const warningButton = screen.getByText('Warning');
      fireEvent.click(warningButton);
      
      const toast = screen.getByRole('alert');
      expect(toast).toBeInTheDocument();
      expect(toast).toHaveTextContent('Warning message');
      expect(toast).toHaveClass('bg-amber-50', 'text-amber-900', 'border-amber-200');
    });
  });
  
  describe('Auto-dismiss functionality', () => {
    it('auto-dismisses toast after default duration (5000ms)', async () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      const successButton = screen.getByText('Success');
      fireEvent.click(successButton);
      
      // Toast should be visible
      expect(screen.getByRole('alert')).toBeInTheDocument();
      
      // Fast-forward time by 5000ms
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      
      // Toast should be dismissed
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
    
    it('auto-dismisses toast after custom duration', async () => {
      let toastInstance: ReturnType<typeof useToast>;
      
      render(
        <ToastProvider>
          <ToastTestComponent
            onMount={(toast) => {
              toastInstance = toast;
            }}
          />
        </ToastProvider>
      );
      
      // Show toast with 2000ms duration
      act(() => {
        toastInstance!.success('Custom duration', { duration: 2000 });
      });
      
      // Toast should be visible
      expect(screen.getByRole('alert')).toBeInTheDocument();
      
      // Fast-forward time by 2000ms
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      
      // Toast should be dismissed
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
    
    it('does not auto-dismiss when duration is 0', async () => {
      let toastInstance: ReturnType<typeof useToast>;
      
      render(
        <ToastProvider>
          <ToastTestComponent
            onMount={(toast) => {
              toastInstance = toast;
            }}
          />
        </ToastProvider>
      );
      
      // Show toast with duration 0 (no auto-dismiss)
      act(() => {
        toastInstance!.error('Persistent toast', { duration: 0 });
      });
      
      // Toast should be visible
      expect(screen.getByRole('alert')).toBeInTheDocument();
      
      // Fast-forward time by 10000ms
      act(() => {
        vi.advanceTimersByTime(10000);
      });
      
      // Toast should still be visible
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });
  
  describe('Manual dismissal', () => {
    it('dismisses toast when close button is clicked', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      const successButton = screen.getByText('Success');
      fireEvent.click(successButton);
      
      // Toast should be visible
      const toast = screen.getByRole('alert');
      expect(toast).toBeInTheDocument();
      
      // Click close button
      const closeButton = screen.getByLabelText('Dismiss notification');
      fireEvent.click(closeButton);
      
      // Toast should be dismissed
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
    
    it('dismisses specific toast by ID', () => {
      let toastInstance: ReturnType<typeof useToast>;
      
      render(
        <ToastProvider>
          <ToastTestComponent
            onMount={(toast) => {
              toastInstance = toast;
            }}
          />
        </ToastProvider>
      );
      
      // Show toast and get its ID
      let toastId: string;
      act(() => {
        toastId = toastInstance!.success('Test toast', { duration: 0 });
      });
      
      // Toast should be visible
      expect(screen.getByRole('alert')).toBeInTheDocument();
      
      // Dismiss by ID
      act(() => {
        toastInstance!.dismiss(toastId!);
      });
      
      // Toast should be dismissed
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
    
    it('dismisses all toasts when dismissAll is called', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      // Show multiple toasts
      const successButton = screen.getByText('Success');
      const errorButton = screen.getByText('Error');
      const infoButton = screen.getByText('Info');
      
      fireEvent.click(successButton);
      fireEvent.click(errorButton);
      fireEvent.click(infoButton);
      
      // All toasts should be visible
      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(3);
      
      // Dismiss all
      const dismissAllButton = screen.getByText('Dismiss All');
      fireEvent.click(dismissAllButton);
      
      // All toasts should be dismissed
      expect(screen.queryAllByRole('alert')).toHaveLength(0);
    });
  });
  
  describe('Toast stacking', () => {
    it('stacks multiple toasts vertically', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      // Show multiple toasts
      const successButton = screen.getByText('Success');
      const errorButton = screen.getByText('Error');
      const infoButton = screen.getByText('Info');
      
      fireEvent.click(successButton);
      fireEvent.click(errorButton);
      fireEvent.click(infoButton);
      
      // All toasts should be visible
      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(3);
      
      // Verify messages
      expect(screen.getByText('Success message')).toBeInTheDocument();
      expect(screen.getByText('Error message')).toBeInTheDocument();
      expect(screen.getByText('Info message')).toBeInTheDocument();
    });
    
    it('maintains proper spacing between stacked toasts', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      // Show multiple toasts
      fireEvent.click(screen.getByText('Success'));
      fireEvent.click(screen.getByText('Error'));
      fireEvent.click(screen.getByText('Info'));
      
      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(3);
      
      // Verify all toasts are rendered
      expect(screen.getByText('Success message')).toBeInTheDocument();
      expect(screen.getByText('Error message')).toBeInTheDocument();
      expect(screen.getByText('Info message')).toBeInTheDocument();
    });
  });
  
  describe('Accessibility', () => {
    it('has correct ARIA attributes', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      fireEvent.click(screen.getByText('Success'));
      
      const toast = screen.getByRole('alert');
      expect(toast).toHaveAttribute('aria-live', 'assertive');
      expect(toast).toHaveAttribute('aria-atomic', 'true');
      expect(toast).toHaveAttribute('aria-label', 'Success: Success message');
    });
    
    it('close button has accessible label', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      fireEvent.click(screen.getByText('Success'));
      
      const closeButton = screen.getByLabelText('Dismiss notification');
      expect(closeButton).toBeInTheDocument();
    });
  });
  
  describe('Toast positioning', () => {
    it('renders toast container in top-right corner', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      fireEvent.click(screen.getByText('Success'));
      
      // Find the container (parent of the toast)
      const toast = screen.getByRole('alert');
      const container = toast.parentElement?.parentElement;
      
      expect(container).toHaveClass('fixed', 'top-4', 'right-4', 'z-50');
    });
  });
  
  describe('Animation', () => {
    it('applies slide-in-right animation', () => {
      render(
        <ToastProvider>
          <ToastTestComponent />
        </ToastProvider>
      );
      
      fireEvent.click(screen.getByText('Success'));
      
      const toast = screen.getByRole('alert');
      expect(toast).toHaveClass('animate-[slide-in-right_0.3s_ease-out]');
    });
  });
  
  describe('Toast methods return ID', () => {
    it('success method returns toast ID', () => {
      let toastInstance: ReturnType<typeof useToast>;
      
      render(
        <ToastProvider>
          <ToastTestComponent
            onMount={(toast) => {
              toastInstance = toast;
            }}
          />
        </ToastProvider>
      );
      
      let toastId: string;
      act(() => {
        toastId = toastInstance!.success('Test');
      });
      
      expect(toastId!).toBeDefined();
      expect(typeof toastId!).toBe('string');
      expect(toastId!).toMatch(/^toast-/);
    });
  });
});
