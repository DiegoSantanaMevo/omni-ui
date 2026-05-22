import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Modal, ModalSize } from './Modal';

describe('Modal - Responsive behavior', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    title: 'Responsive Modal',
    children: <div>Modal content</div>,
  };

  afterEach(() => {
    document.body.style.overflow = '';
  });

  describe('Mobile viewport adjustments (Requirement 25.3)', () => {
    it('uses w-full class to fill available width on small screens', () => {
      render(<Modal {...defaultProps} size="lg" />);

      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('w-full');
    });

    it('constrains width with max-w utility so modal does not exceed viewport', () => {
      render(<Modal {...defaultProps} size="md" />);

      const dialog = screen.getByRole('dialog');
      // w-full ensures it fills available space, max-w-md caps it on larger screens
      expect(dialog).toHaveClass('w-full');
      expect(dialog).toHaveClass('max-w-md');
    });

    it('wraps modal in a container with padding for mobile safe area', () => {
      render(<Modal {...defaultProps} />);

      const backdrop = screen.getByTestId('modal-backdrop');
      // p-4 ensures the modal never touches viewport edges on mobile
      expect(backdrop).toHaveClass('p-4');
    });

    it('centers modal vertically and horizontally using flex utilities', () => {
      render(<Modal {...defaultProps} />);

      const backdrop = screen.getByTestId('modal-backdrop');
      expect(backdrop).toHaveClass('flex');
      expect(backdrop).toHaveClass('items-center');
      expect(backdrop).toHaveClass('justify-center');
    });

    it('uses fixed positioning to cover the full viewport', () => {
      render(<Modal {...defaultProps} />);

      const backdrop = screen.getByTestId('modal-backdrop');
      expect(backdrop).toHaveClass('fixed');
      expect(backdrop).toHaveClass('inset-0');
    });
  });

  describe('Size variants render correctly for all viewports', () => {
    const sizes: ModalSize[] = ['sm', 'md', 'lg', 'xl'];

    sizes.forEach((size) => {
      it(`size="${size}" applies w-full with max-w-${size} for responsive scaling`, () => {
        render(<Modal {...defaultProps} size={size} />);

        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveClass('w-full');
        expect(dialog).toHaveClass(`max-w-${size}`);
      });
    });
  });

  describe('Content accessibility on small screens', () => {
    it('modal body has padding for readable content on mobile', () => {
      render(<Modal {...defaultProps} />);

      const dialog = screen.getByRole('dialog');
      // The body section should have horizontal padding
      const body = dialog.querySelector('.px-6');
      expect(body).toBeInTheDocument();
    });

    it('title is visible and properly labeled for screen readers', () => {
      render(<Modal {...defaultProps} title="Mobile Title" />);

      const title = screen.getByText('Mobile Title');
      expect(title).toBeInTheDocument();
      expect(title).toHaveAttribute('id', 'modal-title');

      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-labelledby', 'modal-title');
    });

    it('close button is accessible on small screens', () => {
      render(<Modal {...defaultProps} />);

      const closeButton = screen.getByLabelText('Close modal');
      expect(closeButton).toBeInTheDocument();
      // Close button should have focus ring for touch/keyboard accessibility
      expect(closeButton.className).toContain('focus:ring-2');
    });

    it('prevents body scroll to avoid content shifting on mobile', () => {
      render(<Modal {...defaultProps} />);

      expect(document.body.style.overflow).toBe('hidden');
    });
  });
});
