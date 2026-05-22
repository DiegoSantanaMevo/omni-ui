import React, { useEffect, useRef } from 'react';
import { cn } from '@/utils/cn';

/**
 * Size variants for the Modal component
 */
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Props for the Modal component
 */
export interface ModalProps {
  /**
   * Controls whether the modal is visible
   */
  isOpen: boolean;
  
  /**
   * Callback invoked when the modal should close
   * Triggered by backdrop click, Escape key, or close button
   */
  onClose: () => void;
  
  /**
   * Title displayed in the modal header
   */
  title: string;
  
  /**
   * Content to display in the modal body
   */
  children: React.ReactNode;
  
  /**
   * Size of the modal
   * - sm: max-w-sm (384px)
   * - md: max-w-md (448px)
   * - lg: max-w-lg (512px)
   * - xl: max-w-xl (576px)
   * @default 'md'
   */
  size?: ModalSize;
  
  /**
   * Whether clicking the backdrop should close the modal
   * @default true
   */
  closeOnBackdropClick?: boolean;
  
  /**
   * Whether pressing Escape key should close the modal
   * @default true
   */
  closeOnEscape?: boolean;
  
  /**
   * Additional CSS classes to apply to the modal container
   */
  className?: string;
}

/**
 * Modal component for displaying focused content overlays with backdrop and focus trap
 * 
 * @example
 * ```tsx
 * <Modal isOpen={isOpen} onClose={handleClose} title="User Details">
 *   <UserForm onSubmit={handleSubmit} />
 *   <div className="flex justify-end gap-2 mt-4">
 *     <Button variant="secondary" onClick={handleClose}>Cancel</Button>
 *     <Button variant="primary" onClick={handleSubmit}>Save</Button>
 *   </div>
 * </Modal>
 * ```
 * 
 * **Validates: Requirements 15.1-15.13**
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  
  // Size mappings for modal max-width
  const sizeClasses: Record<ModalSize, string> = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };
  
  // Handle Escape key press
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, closeOnEscape, onClose]);
  
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;
    
    // Store original body overflow
    const originalOverflow = document.body.style.overflow;
    
    // Prevent scroll
    document.body.style.overflow = 'hidden';
    
    // Restore on cleanup
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);
  
  // Focus management and focus trap
  useEffect(() => {
    if (!isOpen || !modalRef.current) return;
    
    // Store the element that had focus before modal opened
    previousActiveElement.current = document.activeElement as HTMLElement;
    
    // Get all focusable elements within the modal
    const getFocusableElements = (): HTMLElement[] => {
      if (!modalRef.current) return [];
      
      const focusableSelectors = [
        'button:not([disabled])',
        '[href]',
        'input:not([disabled])',
        'select:not([disabled])',
        'textarea:not([disabled])',
        '[tabindex]:not([tabindex="-1"])',
      ].join(', ');
      
      return Array.from(modalRef.current.querySelectorAll(focusableSelectors));
    };
    
    // Focus the first focusable element
    const focusableElements = getFocusableElements();
    if (focusableElements.length > 0 && focusableElements[0]) {
      focusableElements[0].focus();
    }
    
    // Handle Tab key for focus trap
    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      
      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) return;
      
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      
      if (event.shiftKey) {
        // Shift + Tab: moving backwards
        if (document.activeElement === firstElement && lastElement) {
          event.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab: moving forwards
        if (document.activeElement === lastElement && firstElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };
    
    document.addEventListener('keydown', handleTab);
    
    // Restore focus when modal closes
    return () => {
      document.removeEventListener('keydown', handleTab);
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    };
  }, [isOpen]);
  
  // Handle backdrop click
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && event.target === event.currentTarget) {
      onClose();
    }
  };
  
  // Don't render anything if modal is not open
  if (!isOpen) return null;
  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      data-testid="modal-backdrop"
    >
      {/* Backdrop with blur effect */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-hidden="true"
      />
      
      {/* Modal dialog */}
      <div
        ref={modalRef}
        className={cn(
          // Base styles
          'relative w-full bg-white rounded-lg shadow-xl',
          // Animation
          'animate-[fade-scale-in_0.2s_ease-out]',
          // Size
          sizeClasses[size],
          // Custom classes
          className
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2
            id="modal-title"
            className="text-lg font-semibold text-gray-900"
          >
            {title}
          </h2>
          
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
            aria-label="Close modal"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        
        {/* Body */}
        <div className="px-6 py-4">
          {children}
        </div>
      </div>
    </div>
  );
};

Modal.displayName = 'Modal';
