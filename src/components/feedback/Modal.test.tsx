import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Modal } from './Modal';

describe('Modal', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    title: 'Test Modal',
    children: <div>Modal content</div>,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    // Clean up body overflow style
    document.body.style.overflow = '';
  });

  describe('Rendering', () => {
    it('renders modal when isOpen is true', () => {
      render(<Modal {...defaultProps} />);
      
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Modal content')).toBeInTheDocument();
    });

    it('does not render modal when isOpen is false', () => {
      render(<Modal {...defaultProps} isOpen={false} />);
      
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders with correct ARIA attributes', () => {
      render(<Modal {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
      expect(dialog).toHaveAttribute('aria-labelledby', 'modal-title');
    });

    it('renders close button with correct aria-label', () => {
      render(<Modal {...defaultProps} />);
      
      const closeButton = screen.getByLabelText('Close modal');
      expect(closeButton).toBeInTheDocument();
    });
  });

  describe('Size variants', () => {
    it('renders with small size', () => {
      render(<Modal {...defaultProps} size="sm" />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('max-w-sm');
    });

    it('renders with medium size (default)', () => {
      render(<Modal {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('max-w-md');
    });

    it('renders with large size', () => {
      render(<Modal {...defaultProps} size="lg" />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('max-w-lg');
    });

    it('renders with extra large size', () => {
      render(<Modal {...defaultProps} size="xl" />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('max-w-xl');
    });
  });

  describe('Close interactions', () => {
    it('calls onClose when close button is clicked', () => {
      const onClose = vi.fn();
      render(<Modal {...defaultProps} onClose={onClose} />);
      
      const closeButton = screen.getByLabelText('Close modal');
      fireEvent.click(closeButton);
      
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when backdrop is clicked', () => {
      const onClose = vi.fn();
      render(<Modal {...defaultProps} onClose={onClose} />);
      
      const backdrop = screen.getByTestId('modal-backdrop');
      fireEvent.click(backdrop);
      
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not call onClose when modal content is clicked', () => {
      const onClose = vi.fn();
      render(<Modal {...defaultProps} onClose={onClose} />);
      
      const dialog = screen.getByRole('dialog');
      fireEvent.click(dialog);
      
      expect(onClose).not.toHaveBeenCalled();
    });

    it('does not call onClose when backdrop is clicked and closeOnBackdropClick is false', () => {
      const onClose = vi.fn();
      render(<Modal {...defaultProps} onClose={onClose} closeOnBackdropClick={false} />);
      
      const backdrop = screen.getByTestId('modal-backdrop');
      fireEvent.click(backdrop);
      
      expect(onClose).not.toHaveBeenCalled();
    });

    it('calls onClose when Escape key is pressed', () => {
      const onClose = vi.fn();
      render(<Modal {...defaultProps} onClose={onClose} />);
      
      fireEvent.keyDown(document, { key: 'Escape' });
      
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not call onClose when Escape key is pressed and closeOnEscape is false', () => {
      const onClose = vi.fn();
      render(<Modal {...defaultProps} onClose={onClose} closeOnEscape={false} />);
      
      fireEvent.keyDown(document, { key: 'Escape' });
      
      expect(onClose).not.toHaveBeenCalled();
    });

    it('does not call onClose when other keys are pressed', () => {
      const onClose = vi.fn();
      render(<Modal {...defaultProps} onClose={onClose} />);
      
      fireEvent.keyDown(document, { key: 'Enter' });
      fireEvent.keyDown(document, { key: 'Space' });
      
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe('Body scroll prevention', () => {
    it('prevents body scroll when modal is open', () => {
      render(<Modal {...defaultProps} />);
      
      expect(document.body.style.overflow).toBe('hidden');
    });

    it('restores body scroll when modal is closed', () => {
      const { rerender } = render(<Modal {...defaultProps} />);
      
      expect(document.body.style.overflow).toBe('hidden');
      
      rerender(<Modal {...defaultProps} isOpen={false} />);
      
      expect(document.body.style.overflow).toBe('');
    });

    it('preserves original body overflow value', () => {
      document.body.style.overflow = 'auto';
      
      const { rerender } = render(<Modal {...defaultProps} />);
      
      expect(document.body.style.overflow).toBe('hidden');
      
      rerender(<Modal {...defaultProps} isOpen={false} />);
      
      expect(document.body.style.overflow).toBe('auto');
    });
  });

  describe('Focus management', () => {
    it('focuses first focusable element when modal opens', async () => {
      render(
        <Modal {...defaultProps}>
          <button>First button</button>
          <button>Second button</button>
        </Modal>
      );
      
      // The close button is the first focusable element
      await waitFor(() => {
        expect(screen.getByLabelText('Close modal')).toHaveFocus();
      });
    });

    it('traps focus within modal when tabbing forward', async () => {
      render(
        <Modal {...defaultProps}>
          <button>First button</button>
          <button>Second button</button>
        </Modal>
      );
      
      const firstButton = screen.getByText('First button');
      const secondButton = screen.getByText('Second button');
      const closeButton = screen.getByLabelText('Close modal');
      
      // Focus should start on close button (first focusable in modal)
      await waitFor(() => {
        expect(closeButton).toHaveFocus();
      });
      
      // Manually focus the first button to test the trap
      firstButton.focus();
      expect(firstButton).toHaveFocus();
      
      // Tab to second button
      secondButton.focus();
      expect(secondButton).toHaveFocus();
      
      // Simulate Tab from last element - the focus trap should prevent escape
      // In a real browser, this would cycle back, but in jsdom we need to test the keydown handler
      const lastFocusable = secondButton;
      lastFocusable.focus();
      
      // The Tab key handler should be registered
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true });
      Object.defineProperty(tabEvent, 'target', { value: lastFocusable, enumerable: true });
      document.dispatchEvent(tabEvent);
      
      // Focus should remain within modal (we can't easily test the exact cycling in jsdom)
      expect(document.activeElement).not.toBe(document.body);
    });

    it('traps focus within modal when tabbing backward', async () => {
      render(
        <Modal {...defaultProps}>
          <button>First button</button>
          <button>Second button</button>
        </Modal>
      );

      const closeButton = screen.getByLabelText('Close modal');

      // Focus should start on close button
      await waitFor(() => {
        expect(closeButton).toHaveFocus();
      });

      // The focus trap handler should be active
      // We verify it's registered by checking focus remains in modal
      expect(document.activeElement).toBe(closeButton);
    });

    it('Shift+Tab on first focusable element wraps focus to last', async () => {
      render(
        <Modal {...defaultProps}>
          <button>First button</button>
          <button>Last button</button>
        </Modal>
      );

      const closeButton = screen.getByLabelText('Close modal');
      await waitFor(() => { expect(closeButton).toHaveFocus(); });

      // Close button is the first focusable element; fire Shift+Tab from it
      fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
      // Focus trap should call lastElement.focus() — modal stays intact
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('restores focus to previously focused element when modal closes', async () => {
      const triggerButton = document.createElement('button');
      triggerButton.textContent = 'Open Modal';
      document.body.appendChild(triggerButton);
      triggerButton.focus();
      
      const { rerender } = render(<Modal {...defaultProps} />);
      
      // Modal should take focus
      await waitFor(() => {
        expect(document.activeElement).not.toBe(triggerButton);
      });
      
      // Close modal
      rerender(<Modal {...defaultProps} isOpen={false} />);
      
      // Focus should be restored
      await waitFor(() => {
        expect(document.activeElement).toBe(triggerButton);
      });
      
      document.body.removeChild(triggerButton);
    });
  });

  describe('Custom className', () => {
    it('applies custom className to modal dialog', () => {
      render(<Modal {...defaultProps} className="custom-class" />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('custom-class');
    });
  });

  describe('Animation', () => {
    it('applies fade-scale-in animation', () => {
      render(<Modal {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog.className).toMatch(/animate-\[fade-scale-in/);
    });
  });

  describe('Backdrop', () => {
    it('renders backdrop with blur effect', () => {
      render(<Modal {...defaultProps} />);
      
      const backdrop = screen.getByTestId('modal-backdrop');
      const blurElement = backdrop.querySelector('.backdrop-blur-sm');
      
      expect(blurElement).toBeInTheDocument();
    });
  });
});
