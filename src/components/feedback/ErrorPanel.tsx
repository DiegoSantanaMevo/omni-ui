import React from 'react';
import { cn } from '@/utils/cn';

/**
 * Type of error to display
 */
export type ErrorKind = 'not-found' | 'forbidden' | 'server-error' | 'network-error';

/**
 * Optional call-to-action for the ErrorPanel
 */
export interface ErrorPanelAction {
  /** Button label */
  label: string;
  /** Callback when the action button is clicked */
  onClick: () => void;
}

/**
 * Props for the ErrorPanel component
 */
export interface ErrorPanelProps {
  /**
   * The type of error to display.
   * Each kind has a default title, message, and icon.
   */
  kind: ErrorKind;
  /** Override the default title for this error kind */
  title?: string;
  /** Override the default message for this error kind */
  message?: string;
  /** Optional call-to-action button */
  action?: ErrorPanelAction;
  /** Additional CSS classes */
  className?: string;
}

interface ErrorConfig {
  defaultTitle: string;
  defaultMessage: string;
  Icon: React.FC<{ className?: string }>;
  iconColor: string;
}

const NotFoundIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
  </svg>
);

const ForbiddenIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
  </svg>
);

const ServerErrorIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
  </svg>
);

const NetworkErrorIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
  </svg>
);

const errorConfigs: Record<ErrorKind, ErrorConfig> = {
  'not-found': {
    defaultTitle: 'Page Not Found',
    defaultMessage: 'The resource you are looking for does not exist or has been moved.',
    Icon: NotFoundIcon,
    iconColor: 'text-gray-400',
  },
  'forbidden': {
    defaultTitle: 'Access Denied',
    defaultMessage: 'You do not have permission to view this page.',
    Icon: ForbiddenIcon,
    iconColor: 'text-amber-500',
  },
  'server-error': {
    defaultTitle: 'Server Error',
    defaultMessage: 'Something went wrong on our end. Please try again in a few moments.',
    Icon: ServerErrorIcon,
    iconColor: 'text-red-500',
  },
  'network-error': {
    defaultTitle: 'Connection Error',
    defaultMessage: 'Unable to connect to the server. Check your internet connection and try again.',
    Icon: NetworkErrorIcon,
    iconColor: 'text-blue-500',
  },
};

/**
 * ErrorPanel displays a full-panel error state for common HTTP / network error conditions.
 * Each `kind` provides sensible defaults that can be overridden.
 *
 * @example
 * ```tsx
 * <ErrorPanel
 *   kind="not-found"
 *   action={{ label: 'Go back', onClick: () => router.back() }}
 * />
 * ```
 */
export const ErrorPanel: React.FC<ErrorPanelProps> = ({
  kind,
  title,
  message,
  action,
  className,
}) => {
  const { defaultTitle, defaultMessage, Icon, iconColor } = errorConfigs[kind];

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 px-4 text-center',
        className
      )}
      role="alert"
      aria-live="assertive"
    >
      <Icon className={cn('w-16 h-16 mb-5', iconColor)} aria-hidden="true" />

      <h2 className="text-xl font-bold text-gray-900 mb-2">
        {title ?? defaultTitle}
      </h2>

      <p className="text-sm text-gray-500 max-w-sm mb-6">
        {message ?? defaultMessage}
      </p>

      {action && (
        <button
          onClick={action.onClick}
          className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

ErrorPanel.displayName = 'ErrorPanel';
