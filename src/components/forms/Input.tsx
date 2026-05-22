import React from 'react';

/**
 * Props for the Input component
 */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * Label text displayed above the input field
   */
  label: string;
  
  /**
   * Error message displayed below the input field in red
   * When provided, applies red border to the input
   */
  error?: string;
  
  /**
   * Placeholder text shown when input is empty
   */
  placeholder?: string;
  
  /**
   * Whether the input is disabled
   * When true, applies disabled styling and prevents interaction
   */
  disabled?: boolean;
}

/**
 * Input component for text input with label and error states
 * 
 * @example
 * ```tsx
 * <Input 
 *   label="Email" 
 *   placeholder="Enter your email"
 *   error="Email is required"
 * />
 * ```
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, placeholder, disabled = false, className = '', id, ...props }, ref) => {
    // Generate unique ID for label association if not provided
    const inputId = id || React.useId();
    
    // Base input styles
    const baseClasses = 'w-full px-3 py-2 text-base rounded-lg border transition-colors';
    
    // Focus ring styles using Tailwind ring utilities
    const focusClasses = 'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500';
    
    // Error state styles
    const errorClasses = error 
      ? 'border-red-500 text-red-900 placeholder-red-300 focus:ring-red-500' 
      : 'border-gray-300 text-gray-900 placeholder-gray-400';
    
    // Disabled state styles
    const disabledClasses = disabled 
      ? 'bg-gray-100 text-gray-500 cursor-not-allowed opacity-60' 
      : 'bg-white';
    
    const inputClasses = `${baseClasses} ${focusClasses} ${errorClasses} ${disabledClasses} ${className}`;
    
    return (
      <div className="w-full">
        {/* Label */}
        <label 
          htmlFor={inputId}
          className={`block text-sm font-medium mb-1.5 ${disabled ? 'text-gray-500' : 'text-gray-700'}`}
        >
          {label}
        </label>
        
        {/* Input field */}
        <input
          ref={ref}
          id={inputId}
          type="text"
          placeholder={placeholder}
          disabled={disabled}
          className={inputClasses}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        
        {/* Error message */}
        {error && (
          <p 
            id={`${inputId}-error`}
            className="mt-1.5 text-sm text-red-600"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
