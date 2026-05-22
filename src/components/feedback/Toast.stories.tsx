import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider, useToast } from './Toast';

const meta: Meta<typeof ToastProvider> = {
  title: 'Feedback/Toast',
  component: ToastProvider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ToastProvider>;

/**
 * Demo component to trigger toasts
 */
const ToastDemo: React.FC<{ variant?: 'success' | 'error' | 'info' | 'warning'; duration?: number }> = ({
  variant = 'success',
  duration = 5000,
}) => {
  const toast = useToast();
  
  const messages = {
    success: 'Operation completed successfully!',
    error: 'An error occurred while processing your request.',
    info: 'Here is some information you should know.',
    warning: 'Please review this warning before proceeding.',
  };
  
  const handleClick = () => {
    toast[variant](messages[variant], { duration });
  };
  
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <button
        onClick={handleClick}
        className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
      >
        Show {variant.charAt(0).toUpperCase() + variant.slice(1)} Toast
      </button>
      <p className="text-sm text-gray-600">
        Click the button to show a toast notification
      </p>
    </div>
  );
};

/**
 * Demo component to show all variants
 */
const AllVariantsDemo: React.FC = () => {
  const toast = useToast();
  
  const showAllToasts = () => {
    toast.success('Operation completed successfully!');
    setTimeout(() => toast.error('An error occurred while processing.'), 200);
    setTimeout(() => toast.warning('Please review this warning.'), 400);
    setTimeout(() => toast.info('Here is some information.'), 600);
  };
  
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <button
        onClick={showAllToasts}
        className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
      >
        Show All Toast Variants
      </button>
      <p className="text-sm text-gray-600">
        Click to see all toast variants stacked
      </p>
    </div>
  );
};

/**
 * Demo component for persistent toast (no auto-dismiss)
 */
const PersistentToastDemo: React.FC = () => {
  const toast = useToast();
  
  const showPersistentToast = () => {
    toast.error('This toast will not auto-dismiss. Click the X to close.', { duration: 0 });
  };
  
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <button
        onClick={showPersistentToast}
        className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
      >
        Show Persistent Toast
      </button>
      <p className="text-sm text-gray-600">
        This toast requires manual dismissal (duration: 0)
      </p>
    </div>
  );
};

/**
 * Demo component for custom duration
 */
const CustomDurationDemo: React.FC = () => {
  const toast = useToast();
  
  const showShortToast = () => {
    toast.info('This toast will dismiss in 2 seconds', { duration: 2000 });
  };
  
  const showLongToast = () => {
    toast.warning('This toast will dismiss in 10 seconds', { duration: 10000 });
  };
  
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <div className="flex gap-2">
        <button
          onClick={showShortToast}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
        >
          Short (2s)
        </button>
        <button
          onClick={showLongToast}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
        >
          Long (10s)
        </button>
      </div>
      <p className="text-sm text-gray-600">
        Test different auto-dismiss durations
      </p>
    </div>
  );
};

/**
 * Demo component for programmatic dismissal
 */
const ProgrammaticDismissDemo: React.FC = () => {
  const toast = useToast();
  
  const showAndDismiss = () => {
    const id = toast.success('This toast will be dismissed programmatically in 2 seconds', {
      duration: 0,
    });
    
    setTimeout(() => {
      toast.dismiss(id);
    }, 2000);
  };
  
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <button
        onClick={showAndDismiss}
        className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
      >
        Show & Auto-Dismiss
      </button>
      <p className="text-sm text-gray-600">
        Demonstrates programmatic dismissal using toast ID
      </p>
    </div>
  );
};

/**
 * Success toast variant
 */
export const Success: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo variant="success" />
    </ToastProvider>
  ),
};

/**
 * Error toast variant
 */
export const Error: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo variant="error" />
    </ToastProvider>
  ),
};

/**
 * Info toast variant
 */
export const Info: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo variant="info" />
    </ToastProvider>
  ),
};

/**
 * Warning toast variant
 */
export const Warning: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo variant="warning" />
    </ToastProvider>
  ),
};

/**
 * All toast variants displayed together
 */
export const AllVariants: Story = {
  render: () => (
    <ToastProvider>
      <AllVariantsDemo />
    </ToastProvider>
  ),
};

/**
 * Persistent toast that doesn't auto-dismiss
 */
export const PersistentToast: Story = {
  render: () => (
    <ToastProvider>
      <PersistentToastDemo />
    </ToastProvider>
  ),
};

/**
 * Custom duration examples
 */
export const CustomDuration: Story = {
  render: () => (
    <ToastProvider>
      <CustomDurationDemo />
    </ToastProvider>
  ),
};

/**
 * Programmatic dismissal example
 */
export const ProgrammaticDismiss: Story = {
  render: () => (
    <ToastProvider>
      <ProgrammaticDismissDemo />
    </ToastProvider>
  ),
};

/**
 * Toast stacking demonstration
 */
export const ToastStacking: Story = {
  render: () => (
    <ToastProvider>
      <div className="flex flex-col items-center gap-4 p-8">
        <button
          onClick={() => {
            const toast = useToast();
            // Create multiple toasts rapidly to show stacking
            for (let i = 1; i <= 5; i++) {
              setTimeout(() => {
                toast.info(`Toast notification ${i}`, { duration: 8000 });
              }, i * 300);
            }
          }}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
        >
          Show Multiple Toasts
        </button>
        <p className="text-sm text-gray-600">
          Demonstrates toast stacking with proper spacing
        </p>
      </div>
    </ToastProvider>
  ),
};
