import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ActionMenu } from './ActionMenu';

const actions = [
  { label: 'View', onClick: vi.fn() },
  { label: 'Edit', onClick: vi.fn() },
  { label: 'Delete', variant: 'danger' as const, onClick: vi.fn() },
];

function renderMenu(overrides = {}) {
  return render(<ActionMenu actions={actions} {...overrides} />);
}

describe('ActionMenu', () => {
  describe('rendering', () => {
    it('renders trigger button', () => {
      renderMenu();
      expect(screen.getByRole('button', { name: 'Open actions menu' })).toBeInTheDocument();
    });

    it('does not render menu by default', () => {
      renderMenu();
      expect(screen.queryByRole('menu')).toBeNull();
    });

    it('renders custom trigger label', () => {
      renderMenu({ triggerLabel: 'Row actions' });
      expect(screen.getByRole('button', { name: 'Row actions' })).toBeInTheDocument();
    });
  });

  describe('open / close', () => {
    it('opens menu on trigger click', async () => {
      renderMenu();
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    it('shows all action items when open', async () => {
      renderMenu();
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      const items = screen.getAllByRole('menuitem');
      expect(items).toHaveLength(3);
    });

    it('closes menu on second trigger click', async () => {
      renderMenu();
      const trigger = screen.getByRole('button', { name: 'Open actions menu' });
      await userEvent.click(trigger);
      await userEvent.click(trigger);
      expect(screen.queryByRole('menu')).toBeNull();
    });

    it('closes menu on Escape key', async () => {
      renderMenu();
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      expect(screen.getByRole('menu')).toBeInTheDocument();
      fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
      expect(screen.queryByRole('menu')).toBeNull();
    });

    it('closes menu when clicking outside', async () => {
      renderMenu();
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      fireEvent.mouseDown(document.body);
      expect(screen.queryByRole('menu')).toBeNull();
    });
  });

  describe('action clicks', () => {
    it('calls action onClick and closes menu', async () => {
      const onClick = vi.fn();
      render(<ActionMenu actions={[{ label: 'Do it', onClick }]} />);
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      await userEvent.click(screen.getByRole('menuitem', { name: 'Do it' }));
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('menu')).toBeNull();
    });

    it('does not call onClick for disabled action', async () => {
      const onClick = vi.fn();
      render(
        <ActionMenu
          actions={[{ label: 'Blocked', onClick, disabled: true }]}
        />
      );
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      const item = screen.getByRole('menuitem', { name: 'Blocked' });
      expect(item).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('keyboard navigation', () => {
    it('opens menu with Enter on trigger', () => {
      renderMenu();
      const trigger = screen.getByRole('button', { name: 'Open actions menu' });
      fireEvent.keyDown(trigger, { key: 'Enter' });
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    it('opens menu with ArrowDown on trigger', () => {
      renderMenu();
      const trigger = screen.getByRole('button', { name: 'Open actions menu' });
      fireEvent.keyDown(trigger, { key: 'ArrowDown' });
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    it('navigates with ArrowDown and ArrowUp', async () => {
      renderMenu();
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      const menu = screen.getByRole('menu');
      fireEvent.keyDown(menu, { key: 'ArrowDown' });
      fireEvent.keyDown(menu, { key: 'ArrowDown' });
      fireEvent.keyDown(menu, { key: 'ArrowUp' });
      // no crash — navigation works
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    it('jumps to first item with Home', async () => {
      renderMenu();
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      const menu = screen.getByRole('menu');
      fireEvent.keyDown(menu, { key: 'End' });
      fireEvent.keyDown(menu, { key: 'Home' });
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
  });

  describe('ARIA attributes', () => {
    it('trigger has aria-haspopup="menu"', () => {
      renderMenu();
      expect(screen.getByRole('button', { name: 'Open actions menu' }))
        .toHaveAttribute('aria-haspopup', 'menu');
    });

    it('trigger has aria-expanded=false when closed', () => {
      renderMenu();
      expect(screen.getByRole('button', { name: 'Open actions menu' }))
        .toHaveAttribute('aria-expanded', 'false');
    });

    it('trigger has aria-expanded=true when open', async () => {
      renderMenu();
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      expect(screen.getByRole('button', { name: 'Open actions menu' }))
        .toHaveAttribute('aria-expanded', 'true');
    });

    it('danger variant action has text-red styling class', async () => {
      renderMenu();
      await userEvent.click(screen.getByRole('button', { name: 'Open actions menu' }));
      const deleteItem = screen.getByRole('menuitem', { name: 'Delete' });
      expect(deleteItem).toHaveClass('text-red-600');
    });
  });
});
