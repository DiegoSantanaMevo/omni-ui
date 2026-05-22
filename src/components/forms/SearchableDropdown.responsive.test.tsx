import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchableDropdown } from './SearchableDropdown';

const options = ['Apple', 'Banana', 'Cherry', 'Dragonfruit', 'Elderberry'];
const getLabel = (o: string) => o;

function renderDropdown(
  props: Partial<Parameters<typeof SearchableDropdown<string>>[0]> = {},
  containerWidth?: string
) {
  const onChange = vi.fn();
  const wrapper = containerWidth ? (
    <div style={{ width: containerWidth }}>
      <SearchableDropdown
        options={options}
        value={null}
        onChange={onChange}
        getOptionLabel={getLabel}
        placeholder="Search..."
        {...props}
      />
    </div>
  ) : (
    <SearchableDropdown
      options={options}
      value={null}
      onChange={onChange}
      getOptionLabel={getLabel}
      placeholder="Search..."
      {...props}
    />
  );

  const utils = render(wrapper);
  return { ...utils, onChange };
}

describe('SearchableDropdown - Responsive Behavior', () => {
  describe('Full Width of Parent Container', () => {
    it('uses w-full class to fill parent container', () => {
      const { container } = renderDropdown();
      const root = container.firstElementChild as HTMLElement;
      expect(root).toHaveClass('w-full');
    });

    it('adapts to narrow parent container (320px mobile)', () => {
      const { container } = renderDropdown({}, '320px');
      const root = container.querySelector('[class*="w-full"]');
      expect(root).toBeInTheDocument();
    });

    it('adapts to medium parent container (768px tablet)', () => {
      const { container } = renderDropdown({}, '768px');
      const root = container.querySelector('[class*="w-full"]');
      expect(root).toBeInTheDocument();
    });

    it('adapts to wide parent container (1920px desktop)', () => {
      const { container } = renderDropdown({}, '1920px');
      const root = container.querySelector('[class*="w-full"]');
      expect(root).toBeInTheDocument();
    });
  });

  describe('Dropdown Menu Does Not Overflow Viewport on Mobile', () => {
    it('dropdown menu uses w-full to match trigger width', async () => {
      renderDropdown({}, '320px');
      await userEvent.click(screen.getByRole('combobox'));
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('w-full');
    });

    it('dropdown menu is positioned absolutely within relative parent', async () => {
      const { container } = renderDropdown({}, '320px');
      const root = container.querySelector('[class*="relative"]');
      expect(root).toBeInTheDocument();

      await userEvent.click(screen.getByRole('combobox'));
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('absolute');
    });

    it('dropdown menu has z-index for proper layering', async () => {
      renderDropdown({}, '320px');
      await userEvent.click(screen.getByRole('combobox'));
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('z-50');
    });
  });

  describe('Search Input is Touch-Friendly', () => {
    it('input has adequate padding for touch targets', () => {
      renderDropdown();
      const input = screen.getByRole('combobox');
      expect(input).toHaveClass('py-2.5', 'px-3');
    });

    it('input text size is readable on mobile', () => {
      renderDropdown();
      const input = screen.getByRole('combobox');
      expect(input).toHaveClass('text-sm');
    });

    it('clear button is accessible as a touch target', () => {
      renderDropdown({ value: 'Apple' });
      const clearBtn = screen.getByRole('button', { name: 'Clear selection' });
      expect(clearBtn).toBeInTheDocument();
      expect(clearBtn).toHaveClass('p-0.5');
    });
  });

  describe('Options List is Scrollable on Mobile', () => {
    it('dropdown has max-height with overflow-y-auto for scrolling', async () => {
      renderDropdown({}, '320px');
      await userEvent.click(screen.getByRole('combobox'));
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('max-h-60', 'overflow-y-auto');
    });

    it('handles many options within scrollable container', async () => {
      const manyOptions = Array.from({ length: 50 }, (_, i) => `Option ${i + 1}`);
      renderDropdown({ options: manyOptions }, '320px');
      await userEvent.click(screen.getByRole('combobox'));
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('max-h-60', 'overflow-y-auto');
      const opts = screen.getAllByRole('option');
      expect(opts).toHaveLength(50);
    });

    it('option items have adequate padding for touch interaction', async () => {
      renderDropdown({}, '320px');
      await userEvent.click(screen.getByRole('combobox'));
      const opts = screen.getAllByRole('option');
      opts.forEach((opt) => {
        expect(opt).toHaveClass('px-3', 'py-2');
      });
    });
  });

  describe('Text is Readable on Mobile (320px+)', () => {
    it('label text uses readable font size', () => {
      renderDropdown({ label: 'Select Fruit' }, '320px');
      const label = screen.getByText('Select Fruit');
      expect(label).toHaveClass('text-sm');
    });

    it('error text uses readable font size', () => {
      renderDropdown({ error: 'Required field' }, '320px');
      const error = screen.getByRole('alert');
      expect(error).toHaveClass('text-xs');
    });

    it('option text uses readable font size', async () => {
      renderDropdown({}, '320px');
      await userEvent.click(screen.getByRole('combobox'));
      const opts = screen.getAllByRole('option');
      opts.forEach((opt) => {
        expect(opt).toHaveClass('text-sm');
      });
    });

    it('"No results" message is readable on mobile', async () => {
      renderDropdown({}, '320px');
      await userEvent.click(screen.getByRole('combobox'));
      fireEvent.change(screen.getByRole('combobox'), { target: { value: 'zzz' } });
      const noResults = screen.getByText('No results found');
      expect(noResults).toHaveClass('text-sm');
    });
  });

  describe('Layout Integrity Across Viewports', () => {
    it('maintains rounded borders on all viewports', () => {
      const { container } = renderDropdown({}, '320px');
      const inputWrapper = container.querySelector('[class*="rounded-lg"]');
      expect(inputWrapper).toBeInTheDocument();
    });

    it('dropdown menu has rounded borders', async () => {
      renderDropdown({}, '320px');
      await userEvent.click(screen.getByRole('combobox'));
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('rounded-lg');
    });

    it('chevron icon is visible and properly sized', () => {
      const { container } = renderDropdown({}, '320px');
      const chevron = container.querySelector('[aria-hidden="true"]');
      expect(chevron).toBeInTheDocument();
      expect(chevron).toHaveClass('w-4', 'h-4');
    });
  });
});
