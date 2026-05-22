import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SidePanel } from './SidePanel';

describe('SidePanel', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    title: 'Test Panel',
    children: <div>Panel content</div>,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    // Clean up body overflow style
    document.body.style.overflow = '';
  });

  describe('Rendering', () => {
    it('renders panel when isOpen is true', () => {
      render(<SidePanel {...defaultProps} />);
      
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Test Panel')).toBeInTheDocument();
      expect(screen.getByText('Panel content')).toBeInTheDocument();
    });

    it('does not render panel when isOpen is false', () => {
      render(<SidePanel {...defaultProps} isOpen={false} />);
      
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders with correct ARIA attributes', () => {
      render(<SidePanel {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
      expect(dialog).toHaveAttribute('aria-labelledby', 'sidepanel-title');
    });

    it('renders close button with correct aria-label', () => {
      render(<SidePanel {...defaultProps} />);
      
      const closeButton = screen.getByLabelText('Close panel');
      expect(closeButton).toBeInTheDocument();
    });

    it('renders with fixed width of 440px', () => {
      render(<SidePanel {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('w-[440px]');
    });
  });

  describe('Close interactions', () => {
    it('calls onClose when close button is clicked', () => {
      const onClose = vi.fn();
      render(<SidePanel {...defaultProps} onClose={onClose} />);
      
      const closeButton = screen.getByLabelText('Close panel');
      fireEvent.click(closeButton);
      
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when backdrop is clicked', () => {
      const onClose = vi.fn();
      render(<SidePanel {...defaultProps} onClose={onClose} />);
      
      const backdrop = screen.getByTestId('sidepanel-backdrop');
      fireEvent.click(backdrop);
      
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not call onClose when panel content is clicked', () => {
      const onClose = vi.fn();
      render(<SidePanel {...defaultProps} onClose={onClose} />);
      
      const dialog = screen.getByRole('dialog');
      fireEvent.click(dialog);
      
      expect(onClose).not.toHaveBeenCalled();
    });

    it('calls onClose when Escape key is pressed', () => {
      const onClose = vi.fn();
      render(<SidePanel {...defaultProps} onClose={onClose} />);
      
      fireEvent.keyDown(document, { key: 'Escape' });
      
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not call onClose when other keys are pressed', () => {
      const onClose = vi.fn();
      render(<SidePanel {...defaultProps} onClose={onClose} />);
      
      fireEvent.keyDown(document, { key: 'Enter' });
      fireEvent.keyDown(document, { key: 'Space' });
      
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe('Body scroll prevention', () => {
    it('prevents body scroll when panel is open', () => {
      render(<SidePanel {...defaultProps} />);
      
      expect(document.body.style.overflow).toBe('hidden');
    });

    it('restores body scroll when panel is closed', () => {
      const { rerender } = render(<SidePanel {...defaultProps} />);
      
      expect(document.body.style.overflow).toBe('hidden');
      
      rerender(<SidePanel {...defaultProps} isOpen={false} />);
      
      expect(document.body.style.overflow).toBe('');
    });

    it('preserves original body overflow value', () => {
      document.body.style.overflow = 'auto';
      
      const { rerender } = render(<SidePanel {...defaultProps} />);
      
      expect(document.body.style.overflow).toBe('hidden');
      
      rerender(<SidePanel {...defaultProps} isOpen={false} />);
      
      expect(document.body.style.overflow).toBe('auto');
    });
  });

  describe('Focus management', () => {
    it('focuses first focusable element when panel opens', async () => {
      render(
        <SidePanel {...defaultProps}>
          <button>First button</button>
          <button>Second button</button>
        </SidePanel>
      );
      
      // The close button is the first focusable element
      await waitFor(() => {
        expect(screen.getByLabelText('Close panel')).toHaveFocus();
      });
    });

    it('restores focus to previously focused element when panel closes', async () => {
      const triggerButton = document.createElement('button');
      triggerButton.textContent = 'Open Panel';
      document.body.appendChild(triggerButton);
      triggerButton.focus();
      
      const { rerender } = render(<SidePanel {...defaultProps} />);
      
      // Panel should take focus
      await waitFor(() => {
        expect(document.activeElement).not.toBe(triggerButton);
      });
      
      // Close panel
      rerender(<SidePanel {...defaultProps} isOpen={false} />);
      
      // Focus should be restored
      await waitFor(() => {
        expect(document.activeElement).toBe(triggerButton);
      });
      
      document.body.removeChild(triggerButton);
    });

    it('handles panel with no focusable elements gracefully', () => {
      render(
        <SidePanel {...defaultProps}>
          <div>No focusable content</div>
        </SidePanel>
      );
      
      // Should not throw error
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  describe('Custom className', () => {
    it('applies custom className to panel', () => {
      render(<SidePanel {...defaultProps} className="custom-class" />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('custom-class');
    });
  });

  describe('Animation', () => {
    it('applies slide-in-right animation', () => {
      render(<SidePanel {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('animate-slide-in-right');
    });
  });

  describe('Backdrop', () => {
    it('renders backdrop with blur effect', () => {
      render(<SidePanel {...defaultProps} />);
      
      const backdrop = screen.getByTestId('sidepanel-backdrop');
      const blurElement = backdrop.querySelector('.backdrop-blur-sm');
      
      expect(blurElement).toBeInTheDocument();
    });
  });

  describe('Layout', () => {
    it('renders with flex column layout', () => {
      render(<SidePanel {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('flex', 'flex-col');
    });

    it('renders header with border', () => {
      render(<SidePanel {...defaultProps} />);
      
      const header = screen.getByText('Test Panel').parentElement;
      expect(header).toHaveClass('border-b', 'border-gray-200');
    });

    it('renders scrollable body content', () => {
      render(<SidePanel {...defaultProps} />);
      
      const body = screen.getByText('Panel content').parentElement;
      expect(body).toHaveClass('overflow-y-auto');
    });
  });

  describe('Responsive behavior', () => {
    it('maintains fixed width on all screen sizes', () => {
      render(<SidePanel {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      // Fixed width should be applied
      expect(dialog).toHaveClass('w-[440px]');
    });

    it('takes full height', () => {
      render(<SidePanel {...defaultProps} />);
      
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('h-full');
    });
  });

  describe('Content overflow', () => {
    it('allows body content to scroll when content is long', () => {
      render(
        <SidePanel {...defaultProps}>
          <div style={{ height: '2000px' }}>Very long content</div>
        </SidePanel>
      );
      
      const body = screen.getByText('Very long content').parentElement;
      expect(body).toHaveClass('overflow-y-auto');
    });
  });

  describe('Multiple panels', () => {
    it('handles multiple panels opening and closing', () => {
      const { rerender } = render(<SidePanel {...defaultProps} />);
      
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(document.body.style.overflow).toBe('hidden');
      
      rerender(<SidePanel {...defaultProps} isOpen={false} />);
      
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(document.body.style.overflow).toBe('');
      
      rerender(<SidePanel {...defaultProps} isOpen={true} />);
      
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(document.body.style.overflow).toBe('hidden');
    });
  });
});
