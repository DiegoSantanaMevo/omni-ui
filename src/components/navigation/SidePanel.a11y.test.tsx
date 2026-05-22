/**
 * Task 32.4 / 32.5 — SidePanel: keyboard navigation and focus management
 */
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SidePanel } from './SidePanel';

function renderPanel(props: Partial<Parameters<typeof SidePanel>[0]> = {}) {
  const onClose = vi.fn();
  return {
    onClose,
    ...render(
      <SidePanel isOpen title="Test Panel" onClose={onClose} {...props}>
        <button>Action button</button>
        <input placeholder="Search" />
      </SidePanel>
    ),
  };
}

describe('SidePanel — keyboard navigation (Task 32.4)', () => {
  it('closes on Escape key', () => {
    const { onClose } = renderPanel();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not respond to Escape when closed', () => {
    const { onClose } = renderPanel({ isOpen: false });
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('close button is interactive', () => {
    const { onClose } = renderPanel();
    const closeBtn = screen.getByRole('button', { name: /close/i });
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('contains focusable elements accessible by keyboard', () => {
    renderPanel();
    const panel = screen.getByRole('dialog');
    const focusable = panel.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    expect(focusable.length).toBeGreaterThanOrEqual(2); // close button + action button
  });
});

describe('SidePanel — focus management (Task 32.5)', () => {
  it('renders with role="dialog"', () => {
    renderPanel();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('has aria-modal="true"', () => {
    renderPanel();
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('dialog is labelled by its title', () => {
    renderPanel({ title: 'Order Details' });
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-labelledby');
    const labelId = dialog.getAttribute('aria-labelledby')!;
    expect(document.getElementById(labelId)).toHaveTextContent('Order Details');
  });

  it('prevents body scroll when open', () => {
    renderPanel();
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('restores body scroll when unmounted', () => {
    const { unmount } = renderPanel();
    unmount();
    expect(document.body.style.overflow).not.toBe('hidden');
  });

  it('does not render panel content when isOpen=false', () => {
    renderPanel({ isOpen: false });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('backdrop click calls onClose', () => {
    const { onClose } = renderPanel();
    const backdrop = document.querySelector('.fixed.inset-0') as HTMLElement;
    if (backdrop) fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalled();
  });

  it('title is visible inside panel', () => {
    renderPanel({ title: 'Seller Info' });
    expect(screen.getByText('Seller Info')).toBeInTheDocument();
  });

  it('renders children inside panel', () => {
    renderPanel();
    expect(screen.getByRole('button', { name: 'Action button' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search')).toBeInTheDocument();
  });
});
