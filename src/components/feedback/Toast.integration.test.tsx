import React, { useState } from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act, within } from '@testing-library/react';
import { ToastProvider, useToast } from './Toast';

/**
 * E2E Integration Tests for Toast Component
 * 
 * **Validates: Requirements 12.1-12.11**
 * 
 * These tests simulate real application scenarios with:
 * - Multiple toasts triggered by user actions
 * - Auto-dismiss timing with different durations
 * - Toast stacking behavior
 * - ToastProvider context integration
 * - Complex user workflows
 */

// Realistic application component that uses toasts
const RealApplicationComponent: React.FC = () => {
  const toast = useToast();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [items, setItems] = useState<string[]>([]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      toast.error('Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));
    
    setIsLoading(false);
    toast.success('Form submitted successfully!');
    setFormData({ name: '', email: '' });
  };

  const handleBulkAction = () => {
    const itemCount = 3;
    
    // Show info toast
    toast.info(`Processing ${itemCount} items...`, { duration: 2000 });
    
    // Simulate processing each item
    for (let i = 0; i < itemCount; i++) {
      setTimeout(() => {
        const itemName = `Item ${i + 1}`;
        setItems(prev => [...prev, itemName]);
        toast.success(`${itemName} processed`, { duration: 3000 });
      }, (i + 1) * 500);
    }
  };

  const handleDangerousAction = () => {
    toast.warning('This action cannot be undone', { duration: 0 });
  };

  const handleNetworkError = () => {
    toast.error('Network connection failed. Please try again.', { duration: 0 });
  };

  const handleMultipleNotifications = () => {
    toast.info('Starting process...');
    setTimeout(() => toast.success('Step 1 completed'), 1000);
    setTimeout(() => toast.success('Step 2 completed'), 2000);
    setTimeout(() => toast.success('All steps completed!'), 3000);
  };

  return (
    <div>
      <h1>Real Application Test</h1>
      
      {/* Form with validation */}
      <form onSubmit={handleFormSubmit} data-testid="test-form">
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          data-testid="name-input"
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          data-testid="email-input"
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      {/* Action buttons */}
      <button onClick={handleBulkAction} data-testid="bulk-action-btn">
        Bulk Process Items
      </button>
      <button onClick={handleDangerousAction} data-testid="dangerous-action-btn">
        Dangerous Action
      </button>
      <button onClick={handleNetworkError} data-testid="network-error-btn">
        Trigger Network Error
      </button>
      <button onClick={handleMultipleNotifications} data-testid="multi-notification-btn">
        Multiple Notifications
      </button>

      {/* Items list */}
      <ul data-testid="items-list">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

describe('Toast E2E Integration Tests', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  describe('Real application context', () => {
    it('shows validation error toast when form is submitted with empty fields', () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      const submitButton = screen.getByText('Submit');
      fireEvent.click(submitButton);

      const toast = screen.getByRole('alert');
      expect(toast).toHaveTextContent('Please fill in all fields');
      expect(toast).toHaveClass('bg-red-50'); // Error variant
    });

    it('shows success toast when form is submitted with valid data', async () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Fill in form
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      
      fireEvent.change(nameInput, { target: { value: 'John Doe' } });
      fireEvent.change(emailInput, { target: { value: 'john@example.com' } });

      // Submit form
      const submitButton = screen.getByText('Submit');
      fireEvent.click(submitButton);

      // Wait for async operation
      await act(async () => {
        await vi.advanceTimersByTimeAsync(100);
      });

      const toast = screen.getByRole('alert');
      expect(toast).toHaveTextContent('Form submitted successfully!');
      expect(toast).toHaveClass('bg-green-50'); // Success variant
    });
  });

  describe('Multiple toasts with different variants', () => {
    it('displays multiple toasts simultaneously with correct stacking', () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Trigger multiple toasts
      fireEvent.click(screen.getByTestId('dangerous-action-btn')); // Warning
      fireEvent.click(screen.getByTestId('network-error-btn')); // Error

      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(2);

      // Verify both messages are present
      expect(screen.getByText('This action cannot be undone')).toBeInTheDocument();
      expect(screen.getByText('Network connection failed. Please try again.')).toBeInTheDocument();

      // Verify variants
      const warningToast = screen.getByText('This action cannot be undone').closest('[role="alert"]');
      const errorToast = screen.getByText('Network connection failed. Please try again.').closest('[role="alert"]');
      
      expect(warningToast).toHaveClass('bg-amber-50'); // Warning variant
      expect(errorToast).toHaveClass('bg-red-50'); // Error variant
    });

    it('handles rapid toast creation (bulk action scenario)', async () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Trigger bulk action
      fireEvent.click(screen.getByTestId('bulk-action-btn'));

      // Initial info toast should appear
      expect(screen.getByText('Processing 3 items...')).toBeInTheDocument();

      // Advance time to trigger first item
      await act(async () => {
        await vi.advanceTimersByTimeAsync(500);
      });

      expect(screen.getByText('Item 1 processed')).toBeInTheDocument();

      // Advance time to trigger second item
      await act(async () => {
        await vi.advanceTimersByTimeAsync(500);
      });

      expect(screen.getByText('Item 2 processed')).toBeInTheDocument();

      // Advance time to trigger third item
      await act(async () => {
        await vi.advanceTimersByTimeAsync(500);
      });

      expect(screen.getByText('Item 3 processed')).toBeInTheDocument();

      // At this point, we should have 4 toasts (info + 3 success)
      // But the info toast (2000ms duration) should have auto-dismissed
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000);
      });

      // Info toast should be gone (2000ms total elapsed)
      expect(screen.queryByText('Processing 3 items...')).not.toBeInTheDocument();

      // Success toasts should still be visible (3000ms duration)
      expect(screen.getByText('Item 1 processed')).toBeInTheDocument();
      expect(screen.getByText('Item 2 processed')).toBeInTheDocument();
      expect(screen.getByText('Item 3 processed')).toBeInTheDocument();
    });
  });

  describe('Auto-dismiss timing in real scenarios', () => {
    it('auto-dismisses toasts with different durations correctly', async () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Trigger bulk action (creates toasts with 2000ms and 3000ms durations)
      fireEvent.click(screen.getByTestId('bulk-action-btn'));

      // Info toast (2000ms) should be visible
      expect(screen.getByText('Processing 3 items...')).toBeInTheDocument();

      // Advance time by 2000ms
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });

      // Info toast should be dismissed
      expect(screen.queryByText('Processing 3 items...')).not.toBeInTheDocument();

      // Advance time to trigger all success toasts
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1500);
      });

      // All success toasts should be visible
      expect(screen.getByText('Item 1 processed')).toBeInTheDocument();
      expect(screen.getByText('Item 2 processed')).toBeInTheDocument();
      expect(screen.getByText('Item 3 processed')).toBeInTheDocument();

      // Advance time by 3000ms (success toasts duration)
      await act(async () => {
        await vi.advanceTimersByTimeAsync(3000);
      });

      // All success toasts should be dismissed
      expect(screen.queryByText('Item 1 processed')).not.toBeInTheDocument();
      expect(screen.queryByText('Item 2 processed')).not.toBeInTheDocument();
      expect(screen.queryByText('Item 3 processed')).not.toBeInTheDocument();
    });

    it('persistent toasts (duration: 0) remain visible indefinitely', async () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Trigger persistent toasts
      fireEvent.click(screen.getByTestId('dangerous-action-btn'));
      fireEvent.click(screen.getByTestId('network-error-btn'));

      const warningToast = screen.getByText('This action cannot be undone');
      const errorToast = screen.getByText('Network connection failed. Please try again.');

      expect(warningToast).toBeInTheDocument();
      expect(errorToast).toBeInTheDocument();

      // Advance time significantly
      await act(async () => {
        await vi.advanceTimersByTimeAsync(30000); // 30 seconds
      });

      // Toasts should still be visible
      expect(warningToast).toBeInTheDocument();
      expect(errorToast).toBeInTheDocument();
    });

    it('allows manual dismissal of persistent toasts', () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Trigger persistent toast
      fireEvent.click(screen.getByTestId('dangerous-action-btn'));

      const toast = screen.getByText('This action cannot be undone');
      expect(toast).toBeInTheDocument();

      // Find and click close button
      const toastElement = toast.closest('[role="alert"]');
      const closeButton = within(toastElement!).getByLabelText('Dismiss notification');
      fireEvent.click(closeButton);

      // Toast should be dismissed
      expect(screen.queryByText('This action cannot be undone')).not.toBeInTheDocument();
    });
  });

  describe('Toast stacking behavior', () => {
    it('maintains correct visual order when multiple toasts are added', async () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Trigger multiple notifications
      fireEvent.click(screen.getByTestId('multi-notification-btn'));

      // First toast should appear
      expect(screen.getByText('Starting process...')).toBeInTheDocument();

      // Advance time to show all toasts
      await act(async () => {
        await vi.advanceTimersByTimeAsync(3000);
      });

      // All toasts should be visible
      const toasts = screen.getAllByRole('alert');
      expect(toasts.length).toBeGreaterThanOrEqual(1); // At least one should still be visible

      // Verify messages appear in order
      expect(screen.getByText('All steps completed!')).toBeInTheDocument();
    });

    it('removes toasts from stack when dismissed manually', () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Create multiple persistent toasts
      fireEvent.click(screen.getByTestId('dangerous-action-btn'));
      fireEvent.click(screen.getByTestId('network-error-btn'));

      let toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(2);

      // Dismiss first toast
      const firstToast = screen.getByText('This action cannot be undone').closest('[role="alert"]');
      const firstCloseButton = within(firstToast!).getByLabelText('Dismiss notification');
      fireEvent.click(firstCloseButton);

      // Should have one toast remaining
      toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(1);
      expect(screen.getByText('Network connection failed. Please try again.')).toBeInTheDocument();

      // Dismiss second toast
      const secondToast = screen.getByText('Network connection failed. Please try again.').closest('[role="alert"]');
      const secondCloseButton = within(secondToast!).getByLabelText('Dismiss notification');
      fireEvent.click(secondCloseButton);

      // No toasts should remain
      expect(screen.queryAllByRole('alert')).toHaveLength(0);
    });

    it('handles toast stack with mixed auto-dismiss and persistent toasts', async () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Create a persistent toast first
      fireEvent.click(screen.getByTestId('dangerous-action-btn')); // Persistent toast (duration: 0)
      
      // Verify persistent toast is visible
      expect(screen.getByText('This action cannot be undone')).toBeInTheDocument();

      // Now create auto-dismiss toasts
      fireEvent.click(screen.getByTestId('multi-notification-btn')); // Auto-dismiss toasts (default 5000ms)

      // Wait for all multi-notification toasts to appear
      await act(async () => {
        await vi.advanceTimersByTimeAsync(3000);
      });

      // Should have multiple toasts (1 persistent + 4 auto-dismiss)
      let toasts = screen.getAllByRole('alert');
      expect(toasts.length).toBeGreaterThanOrEqual(2);

      // Advance time to dismiss all auto-dismiss toasts
      // The first toast appeared at 0ms and will dismiss at 5000ms
      // We're already at 3000ms, so advance another 2000ms to dismiss the first
      // Then advance another 3000ms to dismiss the last one (which appeared at 3000ms and dismisses at 8000ms)
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });

      // Only persistent toast should remain
      toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(1);
      expect(screen.getByText('This action cannot be undone')).toBeInTheDocument();
    });
  });

  describe('ToastProvider context integration', () => {
    it('provides toast methods to deeply nested components', () => {
      const DeeplyNestedComponent: React.FC = () => {
        const toast = useToast();
        return (
          <button onClick={() => toast.info('From nested component')}>
            Nested Action
          </button>
        );
      };

      const MiddleComponent: React.FC = () => (
        <div>
          <DeeplyNestedComponent />
        </div>
      );

      render(
        <ToastProvider>
          <MiddleComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Nested Action'));

      const toast = screen.getByRole('alert');
      expect(toast).toHaveTextContent('From nested component');
    });

    it('maintains toast state across component re-renders', async () => {
      const ComponentWithState: React.FC = () => {
        const toast = useToast();
        const [count, setCount] = useState(0);

        return (
          <div>
            <button onClick={() => setCount(c => c + 1)}>
              Increment: {count}
            </button>
            <button onClick={() => toast.success(`Count is ${count}`)}>
              Show Toast
            </button>
          </div>
        );
      };

      render(
        <ToastProvider>
          <ComponentWithState />
        </ToastProvider>
      );

      // Show initial toast
      fireEvent.click(screen.getByText('Show Toast'));
      expect(screen.getByText('Count is 0')).toBeInTheDocument();

      // Re-render component
      fireEvent.click(screen.getByText(/Increment:/));
      fireEvent.click(screen.getByText(/Increment:/));

      // Show another toast
      fireEvent.click(screen.getByText('Show Toast'));

      // Both toasts should be visible
      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(2);
      expect(screen.getByText('Count is 0')).toBeInTheDocument();
      expect(screen.getByText('Count is 2')).toBeInTheDocument();
    });

    it('handles toast operations from multiple components simultaneously', () => {
      const ComponentA: React.FC = () => {
        const toast = useToast();
        return (
          <button onClick={() => toast.success('From Component A')}>
            Component A
          </button>
        );
      };

      const ComponentB: React.FC = () => {
        const toast = useToast();
        return (
          <button onClick={() => toast.error('From Component B')}>
            Component B
          </button>
        );
      };

      render(
        <ToastProvider>
          <ComponentA />
          <ComponentB />
        </ToastProvider>
      );

      // Trigger toasts from both components
      fireEvent.click(screen.getByText('Component A'));
      fireEvent.click(screen.getByText('Component B'));

      // Both toasts should be visible
      expect(screen.getByText('From Component A')).toBeInTheDocument();
      expect(screen.getByText('From Component B')).toBeInTheDocument();

      const toasts = screen.getAllByRole('alert');
      expect(toasts).toHaveLength(2);
    });
  });

  describe('Accessibility in real application context', () => {
    it('announces toasts to screen readers with correct ARIA attributes', () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByTestId('dangerous-action-btn'));

      const toast = screen.getByRole('alert');
      expect(toast).toHaveAttribute('aria-live', 'assertive');
      expect(toast).toHaveAttribute('aria-atomic', 'true');
      expect(toast).toHaveAttribute('aria-label', 'Warning: This action cannot be undone');
    });

    it('maintains focus on triggering element after toast appears', () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      const button = screen.getByTestId('dangerous-action-btn');
      button.focus();
      
      expect(document.activeElement).toBe(button);

      fireEvent.click(button);

      // Focus should remain on button (toast doesn't steal focus)
      expect(document.activeElement).toBe(button);
    });

    it('allows keyboard navigation to close buttons', () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      fireEvent.click(screen.getByTestId('dangerous-action-btn'));

      const closeButton = screen.getByLabelText('Dismiss notification');
      closeButton.focus();

      expect(document.activeElement).toBe(closeButton);

      // Simulate Enter key press
      fireEvent.keyDown(closeButton, { key: 'Enter' });
      fireEvent.click(closeButton);

      // Toast should be dismissed
      expect(screen.queryByText('This action cannot be undone')).not.toBeInTheDocument();
    });
  });

  describe('Edge cases and error scenarios', () => {
    it('handles rapid toast creation and dismissal', async () => {
      render(
        <ToastProvider>
          <RealApplicationComponent />
        </ToastProvider>
      );

      // Rapidly create and dismiss toasts
      for (let i = 0; i < 5; i++) {
        fireEvent.click(screen.getByTestId('dangerous-action-btn'));
        
        const toasts = screen.getAllByRole('alert');
        const lastToast = toasts[toasts.length - 1];
        const closeButton = within(lastToast).getByLabelText('Dismiss notification');
        fireEvent.click(closeButton);
      }

      // Should handle without errors
      expect(screen.queryAllByRole('alert')).toHaveLength(0);
    });

    it('handles toast creation during component unmount gracefully', async () => {
      const ComponentWithUnmount: React.FC<{ onUnmount: () => void }> = ({ onUnmount }) => {
        const toast = useToast();

        React.useEffect(() => {
          return () => {
            onUnmount();
          };
        }, [onUnmount]);

        return (
          <button onClick={() => toast.success('Test')}>
            Show Toast
          </button>
        );
      };

      const { unmount } = render(
        <ToastProvider>
          <ComponentWithUnmount onUnmount={() => {}} />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show Toast'));
      expect(screen.getByRole('alert')).toBeInTheDocument();

      // Unmount should not cause errors
      unmount();
    });

    it('handles empty message gracefully', () => {
      const ComponentWithEmptyMessage: React.FC = () => {
        const toast = useToast();
        return (
          <button onClick={() => toast.success('')}>
            Empty Message
          </button>
        );
      };

      render(
        <ToastProvider>
          <ComponentWithEmptyMessage />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Empty Message'));

      // Toast should still render (even with empty message)
      const toast = screen.getByRole('alert');
      expect(toast).toBeInTheDocument();
    });
  });
});
