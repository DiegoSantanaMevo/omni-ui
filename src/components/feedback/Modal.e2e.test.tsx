import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from './Modal';
import React, { useState } from 'react';

/**
 * E2E Integration Tests for Modal Component Focus Trap
 * 
 * These tests validate that the Modal component correctly traps keyboard focus
 * within its content, handles Tab key navigation, Escape key handling, and
 * restores focus when closed.
 * 
 * Validates Requirements:
 * - Requirement 15.11: Modal SHALL trap keyboard focus within modal content
 * - Requirement 15.9: Modal SHALL invoke onClose callback when Escape key is pressed
 * - Requirement 15.8: Modal SHALL invoke onClose callback when backdrop is clicked
 * - Requirement 24.5: Modal SHALL trap focus within open dialog
 */

describe('Modal Component - Focus Trap Integration (E2E)', () => {
  beforeEach(() => {
    // Clear document body before each test
    document.body.innerHTML = '';
  });

  describe('Focus Trap Behavior', () => {
    const ModalWithMultipleElements = () => {
      const [isOpen, setIsOpen] = useState(true);

      return (
        <div>
          <button data-testid="trigger-button">Open Modal</button>
          <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Test Modal">
            <button data-testid="first-button">First Button</button>
            <input data-testid="text-input" placeholder="Text input" />
            <a href="#" data-testid="link">Link</a>
            <button data-testid="last-button">Last Button</button>
          </Modal>
        </div>
      );
    };

    it('should trap focus within modal when tabbing forward', async () => {
      const user = userEvent.setup();
      render(<ModalWithMultipleElements />);

      // Wait for modal to be open
      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Close button should be focused initially (first focusable element)
      const closeButton = screen.getByLabelText('Close modal');
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });

      // Tab to first button
      await user.tab();
      const firstButton = screen.getByTestId('first-button');
      expect(document.activeElement).toBe(firstButton);

      // Tab to text input
      await user.tab();
      const textInput = screen.getByTestId('text-input');
      expect(document.activeElement).toBe(textInput);

      // Tab to link
      await user.tab();
      const link = screen.getByTestId('link');
      expect(document.activeElement).toBe(link);

      // Tab to last button
      await user.tab();
      const lastButton = screen.getByTestId('last-button');
      expect(document.activeElement).toBe(lastButton);

      // Tab from last element should cycle back to close button (focus trap)
      await user.tab();
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });
    });

    it('should trap focus within modal when tabbing backward (Shift+Tab)', async () => {
      const user = userEvent.setup();
      render(<ModalWithMultipleElements />);

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Close button should be focused initially
      const closeButton = screen.getByLabelText('Close modal');
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });

      // Shift+Tab from first element should cycle to last element (focus trap)
      await user.tab({ shift: true });
      const lastButton = screen.getByTestId('last-button');
      await waitFor(() => {
        expect(document.activeElement).toBe(lastButton);
      });

      // Continue tabbing backward
      await user.tab({ shift: true });
      const link = screen.getByTestId('link');
      expect(document.activeElement).toBe(link);

      await user.tab({ shift: true });
      const textInput = screen.getByTestId('text-input');
      expect(document.activeElement).toBe(textInput);

      await user.tab({ shift: true });
      const firstButton = screen.getByTestId('first-button');
      expect(document.activeElement).toBe(firstButton);

      // Shift+Tab should cycle back to close button
      await user.tab({ shift: true });
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });
    });

    it('should focus first focusable element when modal opens', async () => {
      const ControlledModal = () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
          <div>
            <button onClick={() => setIsOpen(true)} data-testid="open-button">
              Open Modal
            </button>
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Test Modal">
              <button data-testid="modal-button">Modal Button</button>
            </Modal>
          </div>
        );
      };

      const user = userEvent.setup();
      render(<ControlledModal />);

      const openButton = screen.getByTestId('open-button');
      await user.click(openButton);

      // Wait for modal to open and focus to be set
      await waitFor(() => {
        const closeButton = screen.getByLabelText('Close modal');
        expect(document.activeElement).toBe(closeButton);
      });
    });

    it('should restore focus to trigger element when modal closes', async () => {
      const ControlledModal = () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
          <div>
            <button onClick={() => setIsOpen(true)} data-testid="open-button">
              Open Modal
            </button>
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Test Modal">
              <button data-testid="modal-button">Modal Button</button>
            </Modal>
          </div>
        );
      };

      const user = userEvent.setup();
      render(<ControlledModal />);

      const openButton = screen.getByTestId('open-button');
      
      // Focus and click the open button
      openButton.focus();
      expect(document.activeElement).toBe(openButton);
      
      await user.click(openButton);

      // Wait for modal to open
      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Close the modal
      const closeButton = screen.getByLabelText('Close modal');
      await user.click(closeButton);

      // Wait for modal to close and focus to be restored
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });

      // Focus should be restored to the open button
      await waitFor(() => {
        expect(document.activeElement).toBe(openButton);
      });
    });
  });

  describe('Escape Key Handling', () => {
    it('should close modal when Escape key is pressed', async () => {
      const onClose = vi.fn();
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={onClose} title="Test Modal">
          <button>Test Button</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Press Escape key
      await user.keyboard('{Escape}');

      // onClose should be called
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should not close modal when closeOnEscape is false', async () => {
      const onClose = vi.fn();
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={onClose} title="Test Modal" closeOnEscape={false}>
          <button>Test Button</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Press Escape key
      await user.keyboard('{Escape}');

      // onClose should NOT be called
      expect(onClose).not.toHaveBeenCalled();
    });

    it('should close modal with Escape key while focus is on any element', async () => {
      const onClose = vi.fn();
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={onClose} title="Test Modal">
          <input data-testid="text-input" placeholder="Type here" />
          <button data-testid="button">Button</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Focus on input
      const input = screen.getByTestId('text-input');
      await user.click(input);
      expect(document.activeElement).toBe(input);

      // Press Escape
      await user.keyboard('{Escape}');
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Backdrop Click Handling', () => {
    it('should close modal when backdrop is clicked', async () => {
      const onClose = vi.fn();
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={onClose} title="Test Modal">
          <button>Test Button</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Click backdrop
      const backdrop = screen.getByTestId('modal-backdrop');
      await user.click(backdrop);

      // onClose should be called
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should not close modal when clicking inside modal content', async () => {
      const onClose = vi.fn();
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={onClose} title="Test Modal">
          <div data-testid="modal-content">
            <button>Test Button</button>
          </div>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Click inside modal content
      const modalContent = screen.getByTestId('modal-content');
      await user.click(modalContent);

      // onClose should NOT be called
      expect(onClose).not.toHaveBeenCalled();
    });

    it('should not close modal when closeOnBackdropClick is false', async () => {
      const onClose = vi.fn();
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={onClose} title="Test Modal" closeOnBackdropClick={false}>
          <button>Test Button</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Click backdrop
      const backdrop = screen.getByTestId('modal-backdrop');
      await user.click(backdrop);

      // onClose should NOT be called
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe('Body Scroll Prevention', () => {
    it('should prevent body scroll when modal is open', async () => {
      const { rerender } = render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal">
          <button>Test Button</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Body overflow should be hidden
      expect(document.body.style.overflow).toBe('hidden');

      // Close modal
      rerender(
        <Modal isOpen={false} onClose={() => {}} title="Test Modal">
          <button>Test Button</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });

      // Body overflow should be restored
      expect(document.body.style.overflow).toBe('');
    });
  });

  describe('Complex Focus Scenarios', () => {
    it('should handle modal with form inputs and maintain focus trap', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn();

      const FormModal = () => {
        const [isOpen, setIsOpen] = useState(true);

        return (
          <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Form Modal">
            <form onSubmit={onSubmit}>
              <input data-testid="name-input" placeholder="Name" />
              <input data-testid="email-input" type="email" placeholder="Email" />
              <textarea data-testid="message-textarea" placeholder="Message" />
              <button type="submit" data-testid="submit-button">Submit</button>
              <button type="button" data-testid="cancel-button">Cancel</button>
            </form>
          </Modal>
        );
      };

      render(<FormModal />);

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Tab through all form elements
      const closeButton = screen.getByLabelText('Close modal');
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });

      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('name-input'));

      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('email-input'));

      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('message-textarea'));

      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('submit-button'));

      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('cancel-button'));

      // Tab from last element should cycle back to close button
      await user.tab();
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });
    });

    it('should handle modal with disabled elements correctly', async () => {
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal">
          <button data-testid="enabled-button-1">Enabled 1</button>
          <button data-testid="disabled-button" disabled>Disabled</button>
          <button data-testid="enabled-button-2">Enabled 2</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      const closeButton = screen.getByLabelText('Close modal');
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });

      // Tab should skip disabled button
      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('enabled-button-1'));

      await user.tab();
      // Should skip disabled button and go to enabled-button-2
      expect(document.activeElement).toBe(screen.getByTestId('enabled-button-2'));

      await user.tab();
      // Should cycle back to close button
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });
    });

    it('should handle modal with links and maintain focus trap', async () => {
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal">
          <a href="#link1" data-testid="link-1">Link 1</a>
          <a href="#link2" data-testid="link-2">Link 2</a>
          <button data-testid="button">Button</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      const closeButton = screen.getByLabelText('Close modal');
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });

      // Tab through links and button
      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('link-1'));

      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('link-2'));

      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('button'));

      // Tab should cycle back to close button
      await user.tab();
      await waitFor(() => {
        expect(document.activeElement).toBe(closeButton);
      });
    });
  });

  describe('Multiple Modals Scenario', () => {
    it('should handle focus trap when opening modal from another modal', async () => {
      const user = userEvent.setup();

      const NestedModals = () => {
        const [isFirstOpen, setIsFirstOpen] = useState(true);
        const [isSecondOpen, setIsSecondOpen] = useState(false);

        return (
          <>
            <Modal isOpen={isFirstOpen} onClose={() => setIsFirstOpen(false)} title="First Modal">
              <button onClick={() => setIsSecondOpen(true)} data-testid="open-second">
                Open Second Modal
              </button>
            </Modal>
            <Modal isOpen={isSecondOpen} onClose={() => setIsSecondOpen(false)} title="Second Modal">
              <button data-testid="second-modal-button">Second Modal Button</button>
            </Modal>
          </>
        );
      };

      render(<NestedModals />);

      await waitFor(() => {
        expect(screen.getByText('First Modal')).toBeInTheDocument();
      });

      // Open second modal
      const openSecondButton = screen.getByTestId('open-second');
      await user.click(openSecondButton);

      await waitFor(() => {
        expect(screen.getByText('Second Modal')).toBeInTheDocument();
      });

      // Focus should be in second modal
      const secondModalCloseButton = screen.getAllByLabelText('Close modal')[1];
      await waitFor(() => {
        expect(document.activeElement).toBe(secondModalCloseButton);
      });

      // Tab should stay within second modal
      await user.tab();
      expect(document.activeElement).toBe(screen.getByTestId('second-modal-button'));

      await user.tab();
      await waitFor(() => {
        expect(document.activeElement).toBe(secondModalCloseButton);
      });
    });
  });

  describe('Accessibility Attributes', () => {
    it('should have correct ARIA attributes for focus trap', async () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal">
          <button>Test Button</button>
        </Modal>
      );

      await waitFor(() => {
        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(dialog).toHaveAttribute('aria-labelledby', 'modal-title');
      });
    });

    it('should maintain focus trap with screen reader navigation', async () => {
      const user = userEvent.setup();

      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal">
          <button data-testid="button-1">Button 1</button>
          <button data-testid="button-2">Button 2</button>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      // Verify all focusable elements are within the modal
      const closeButton = screen.getByLabelText('Close modal');
      const button1 = screen.getByTestId('button-1');
      const button2 = screen.getByTestId('button-2');

      const dialog = screen.getByRole('dialog');
      expect(dialog.contains(closeButton)).toBe(true);
      expect(dialog.contains(button1)).toBe(true);
      expect(dialog.contains(button2)).toBe(true);
    });
  });
});
