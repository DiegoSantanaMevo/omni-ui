import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { cn } from '@/utils/cn';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

/**
 * Toast variant types
 */
export type ToastVariant = 'success' | 'warning' | 'info' | 'error';

/**
 * Toast item interface
 */
export interface ToastItem {
  /**
   * Unique identifier for the toast
   */
  id: string;
  
  /**
   * Message to display in the toast
   */
  message: string;
  
  /**
   * Visual variant determining the color scheme and icon
   */
  variant: ToastVariant;
  
  /**
   * Duration in milliseconds before auto-dismiss
   * Set to 0 to disable auto-dismiss
   * @default 5000
   */
  duration: number;
  
  /**
   * Timestamp when the toast was created
   */
  createdAt: number;
}

/**
 * Props for individual Toast component
 */
export interface ToastProps {
  /**
   * Toast item data
   */
  toast: ToastItem;
  
  /**
   * Callback invoked when toast should be dismissed
   */
  onDismiss: (id: string) => void;
  
  /**
   * Index of the toast in the stack (for positioning)
   */
  index: number;
}

/**
 * Options for creating a toast
 */
export interface ToastOptions {
  /**
   * Duration in milliseconds before auto-dismiss
   * Set to 0 to disable auto-dismiss
   * @default 5000
   */
  duration?: number;
}

/**
 * Toast context interface
 */
interface ToastContextValue {
  /**
   * Display a success toast
   */
  success: (message: string, options?: ToastOptions) => string;
  
  /**
   * Display an error toast
   */
  error: (message: string, options?: ToastOptions) => string;
  
  /**
   * Display an info toast
   */
  info: (message: string, options?: ToastOptions) => string;
  
  /**
   * Display a warning toast
   */
  warning: (message: string, options?: ToastOptions) => string;
  
  /**
   * Dismiss a specific toast by ID
   */
  dismiss: (id: string) => void;
  
  /**
   * Dismiss all toasts
   */
  dismissAll: () => void;
}

/**
 * Toast context
 */
const ToastContext = createContext<ToastContextValue | undefined>(undefined);

/**
 * Individual Toast component
 * 
 * **Validates: Requirements 12.1-12.12**
 */
const Toast: React.FC<ToastProps> = ({ toast, onDismiss, index }) => {
  const { variant, message, duration, id } = toast;
  
  // Auto-dismiss timer
  useEffect(() => {
    if (duration === 0) return;
    
    const timer = setTimeout(() => {
      onDismiss(id);
    }, duration);
    
    return () => clearTimeout(timer);
  }, [duration, id, onDismiss]);
  
  // Variant color mappings using design tokens
  const variantClasses: Record<ToastVariant, string> = {
    success: 'bg-green-50 text-green-900 border-green-200',
    warning: 'bg-amber-50 text-amber-900 border-amber-200',
    info: 'bg-blue-50 text-blue-900 border-blue-200',
    error: 'bg-red-50 text-red-900 border-red-200',
  };
  
  // Icon color mappings
  const iconColorClasses: Record<ToastVariant, string> = {
    success: 'text-green-600',
    warning: 'text-amber-600',
    info: 'text-blue-600',
    error: 'text-red-600',
  };
  
  // Icon components
  const icons: Record<ToastVariant, React.ReactNode> = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
  };
  
  // Get ARIA label for screen readers
  const getAriaLabel = (): string => {
    const statusText = variant.charAt(0).toUpperCase() + variant.slice(1);
    return `${statusText}: ${message}`;
  };
  
  return (
    <div
      className={cn(
        // Base styles
        'flex items-start gap-3 w-full max-w-sm p-4 rounded-lg border shadow-lg',
        // Animation - slide in from right
        'animate-[slide-in-right_0.3s_ease-out]',
        // Variant colors
        variantClasses[variant],
        // Positioning for stacking
        'transition-all duration-300'
      )}
      style={{
        marginBottom: index > 0 ? '0.75rem' : '0',
      }}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      aria-label={getAriaLabel()}
    >
      {/* Icon */}
      <div className={cn('flex-shrink-0', iconColorClasses[variant])}>
        {icons[variant]}
      </div>
      
      {/* Message */}
      <div className="flex-1 text-sm font-medium">
        {message}
      </div>
      
      {/* Close button */}
      <button
        type="button"
        onClick={() => onDismiss(id)}
        className={cn(
          'flex-shrink-0 rounded-md p-1 transition-colors',
          'hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-offset-2',
          variant === 'success' && 'focus:ring-green-500',
          variant === 'warning' && 'focus:ring-amber-500',
          variant === 'info' && 'focus:ring-blue-500',
          variant === 'error' && 'focus:ring-red-500'
        )}
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

/**
 * ToastContainer component that renders all active toasts
 */
const ToastContainer: React.FC<{ toasts: ToastItem[]; onDismiss: (id: string) => void }> = ({
  toasts,
  onDismiss,
}) => {
  if (toasts.length === 0) return null;
  
  return (
    <div
      className="fixed top-4 right-4 z-50 flex flex-col-reverse items-end pointer-events-none"
      aria-live="polite"
      aria-relevant="additions removals"
    >
      {toasts.map((toast, arrayIndex) => {
        // Since we use flex-col-reverse, the visual index is reversed
        // The last item in array (highest arrayIndex) appears first visually (index 0)
        // The first item in array (arrayIndex 0) appears last visually
        const visualIndex = toasts.length - 1 - arrayIndex;
        
        return (
          <div key={toast.id} className="pointer-events-auto">
            <Toast toast={toast} onDismiss={onDismiss} index={visualIndex} />
          </div>
        );
      })}
    </div>
  );
};

/**
 * ToastProvider component that manages toast state and provides toast methods
 * 
 * @example
 * ```tsx
 * // Wrap your app with ToastProvider
 * <ToastProvider>
 *   <App />
 * </ToastProvider>
 * 
 * // Use the useToast hook in your components
 * function MyComponent() {
 *   const toast = useToast();
 *   
 *   const handleSuccess = () => {
 *     toast.success('Operation completed successfully!');
 *   };
 *   
 *   const handleError = () => {
 *     toast.error('Something went wrong', { duration: 0 }); // No auto-dismiss
 *   };
 *   
 *   return (
 *     <div>
 *       <button onClick={handleSuccess}>Success</button>
 *       <button onClick={handleError}>Error</button>
 *     </div>
 *   );
 * }
 * ```
 * 
 * **Validates: Requirements 12.1-12.12**
 */
export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  
  // Generate unique ID for toast
  const generateId = useCallback((): string => {
    return `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }, []);
  
  // Add a toast
  const addToast = useCallback(
    (message: string, variant: ToastVariant, options?: ToastOptions): string => {
      const id = generateId();
      const duration = options?.duration ?? 5000;
      
      const newToast: ToastItem = {
        id,
        message,
        variant,
        duration,
        createdAt: Date.now(),
      };
      
      setToasts((prev) => [...prev, newToast]);
      return id;
    },
    [generateId]
  );
  
  // Dismiss a toast
  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);
  
  // Dismiss all toasts
  const dismissAll = useCallback(() => {
    setToasts([]);
  }, []);
  
  // Toast methods
  const success = useCallback(
    (message: string, options?: ToastOptions) => addToast(message, 'success', options),
    [addToast]
  );
  
  const error = useCallback(
    (message: string, options?: ToastOptions) => addToast(message, 'error', options),
    [addToast]
  );
  
  const info = useCallback(
    (message: string, options?: ToastOptions) => addToast(message, 'info', options),
    [addToast]
  );
  
  const warning = useCallback(
    (message: string, options?: ToastOptions) => addToast(message, 'warning', options),
    [addToast]
  );
  
  const value: ToastContextValue = {
    success,
    error,
    info,
    warning,
    dismiss,
    dismissAll,
  };
  
  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
};

/**
 * Hook to access toast methods
 * 
 * @throws {Error} If used outside of ToastProvider
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const toast = useToast();
 *   
 *   const handleClick = () => {
 *     const id = toast.success('Item saved!');
 *     
 *     // Dismiss after custom logic
 *     setTimeout(() => {
 *       toast.dismiss(id);
 *     }, 2000);
 *   };
 *   
 *   return <button onClick={handleClick}>Save</button>;
 * }
 * ```
 * 
 * **Validates: Requirements 12.1-12.12**
 */
export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext);
  
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  
  return context;
};

ToastProvider.displayName = 'ToastProvider';
