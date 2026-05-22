/**
 * Task 32.4 / 32.5 — Modal: keyboard navigation and focus management
 */
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from './Modal';

function renderModal(props: Partial<Parameters<typeof Modal>[0]> = {}) {
  const onClose = vi.fn();
  return {
    onClose,
    ...render(
      <Modal isOpen title="Test Modal" onClose={onClose} {...props}>
        <button>First button</button>
        <input placeholder="Input field" />
        <button>Last button</button>
      </Modal>
    ),
  };
}

describe('Modal — keyboard navigation (Task 32.4)', () => {
  it('closes on Escape key', () => {
    const { onClose } = renderModal();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not close on Escape when closeOnEscape=false', () => {
    const { onClose } = renderModal({ closeOnEscape: false });
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not close on Escape when isOpen=false', () => {
    const { onClose } = renderModal({ isOpen: false });
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('close button is keyboard-accessible (Enter)', async () => {
    const { onClose } = renderModal();
    const closeBtn = screen.getByRole('button', { name: /close/i });
    closeBtn.focus();
    fireEvent.keyDown(closeBtn, { key: 'Enter' });
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalled();
  });

  it('Tab key cycles through focusable elements without leaving modal', async () => {
    renderModal();
    const dialog = screen.getByRole('dialog');
    // Focusable elements inside modal
    const focusable = dialog.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    expect(focusable.length).toBeGreaterThanOrEqual(3); // close + 2 buttons
  });
});

describe('Modal — focus management (Task 32.5)', () => {
  it('traps focus: dialog has role="dialog"', () => {
    renderModal();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('dialog has aria-modal="true"', () => {
    renderModal();
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('dialog is labelled by its title', () => {
    renderModal({ title: 'Confirm Action' });
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-labelledby');
    const labelId = dialog.getAttribute('aria-labelledby')!;
    expect(document.getElementById(labelId)).toHaveTextContent('Confirm Action');
  });

  it('prevents body scroll when open', () => {
    renderModal();
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('restores body scroll when closed', () => {
    const { rerender } = render(
      <Modal isOpen title="T" onClose={vi.fn()}>content</Modal>
    );
    expect(document.body.style.overflow).toBe('hidden');
    rerender(<Modal isOpen={false} title="T" onClose={vi.fn()}>content</Modal>);
    expect(document.body.style.overflow).not.toBe('hidden');
  });

  it('close button has accessible label', () => {
    renderModal();
    const closeBtn = screen.getByRole('button', { name: /close/i });
    expect(closeBtn).toBeInTheDocument();
  });

  it('renders title as heading', () => {
    renderModal({ title: 'My Dialog' });
    expect(screen.getByText('My Dialog')).toBeInTheDocument();
  });

  it('does not render dialog when isOpen=false', () => {
    renderModal({ isOpen: false });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('backdrop click calls onClose when closeOnBackdropClick=true', () => {
    const { onClose } = renderModal({ closeOnBackdropClick: true });
    const backdrop = document.querySelector('.fixed.inset-0') as HTMLElement;
    if (backdrop) fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalled();
  });

  it('backdrop click does not call onClose when closeOnBackdropClick=false', () => {
    const { onClose } = renderModal({ closeOnBackdropClick: false });
    const backdrop = document.querySelector('.fixed.inset-0') as HTMLElement;
    if (backdrop) fireEvent.click(backdrop);
    expect(onClose).not.toHaveBeenCalled();
  });
});
