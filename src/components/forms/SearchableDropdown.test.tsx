import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchableDropdown, filterOptions, highlightMatch } from './SearchableDropdown';

const options = ['Apple', 'Banana', 'Cherry', 'Dragonfruit', 'Elderberry'];
const getLabel = (o: string) => o;

function renderDropdown(props: Partial<Parameters<typeof SearchableDropdown<string>>[0]> = {}) {
  const onChange = vi.fn();
  const utils = render(
    <SearchableDropdown
      options={options}
      value={null}
      onChange={onChange}
      getOptionLabel={getLabel}
      placeholder="Search..."
      {...props}
    />
  );
  return { ...utils, onChange };
}

describe('SearchableDropdown', () => {
  describe('rendering', () => {
    it('renders input with combobox role', () => {
      renderDropdown();
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('renders placeholder', () => {
      renderDropdown({ placeholder: 'Choose one' });
      expect(screen.getByPlaceholderText('Choose one')).toBeInTheDocument();
    });

    it('renders label when provided', () => {
      renderDropdown({ label: 'Fruit' });
      expect(screen.getByLabelText('Fruit')).toBeInTheDocument();
    });

    it('renders error message and role alert', () => {
      renderDropdown({ error: 'Required field' });
      expect(screen.getByRole('alert')).toHaveTextContent('Required field');
    });

    it('renders selected value in the input', () => {
      renderDropdown({ value: 'Apple' });
      expect(screen.getByRole('combobox')).toHaveValue('Apple');
    });

    it('renders disabled input', () => {
      renderDropdown({ disabled: true });
      expect(screen.getByRole('combobox')).toBeDisabled();
    });
  });

  describe('dropdown open/close', () => {
    it('opens dropdown on focus', async () => {
      renderDropdown();
      const input = screen.getByRole('combobox');
      await userEvent.click(input);
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('shows all options when opened with no query', async () => {
      renderDropdown();
      await userEvent.click(screen.getByRole('combobox'));
      const opts = screen.getAllByRole('option');
      expect(opts).toHaveLength(options.length);
    });

    it('closes on Escape key', async () => {
      renderDropdown();
      await userEvent.click(screen.getByRole('combobox'));
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Escape' });
      expect(screen.queryByRole('listbox')).toBeNull();
    });

    it('shows "No results found" for empty filter', async () => {
      renderDropdown();
      await userEvent.click(screen.getByRole('combobox'));
      fireEvent.change(screen.getByRole('combobox'), { target: { value: 'zzz' } });
      expect(screen.getByText('No results found')).toBeInTheDocument();
    });
  });

  describe('filtering', () => {
    it('filters options by query (case-insensitive)', async () => {
      renderDropdown();
      await userEvent.click(screen.getByRole('combobox'));
      // query "berry" matches only "Elderberry"
      fireEvent.change(screen.getByRole('combobox'), { target: { value: 'berry' } });
      const opts = screen.getAllByRole('option');
      expect(opts).toHaveLength(1);
      expect(opts[0].textContent).toContain('Elderberry');
    });
  });

  describe('keyboard navigation', () => {
    it('moves activeIndex down with ArrowDown', async () => {
      renderDropdown();
      const input = screen.getByRole('combobox');
      await userEvent.click(input);
      fireEvent.keyDown(input, { key: 'ArrowDown' });
      expect(input).toHaveAttribute('aria-activedescendant');
    });

    it('selects active option with Enter', async () => {
      const { onChange } = renderDropdown();
      const input = screen.getByRole('combobox');
      await userEvent.click(input);
      fireEvent.keyDown(input, { key: 'ArrowDown' });
      fireEvent.keyDown(input, { key: 'Enter' });
      expect(onChange).toHaveBeenCalledWith(options[0]);
    });

    it('navigates to first item with Home', async () => {
      renderDropdown();
      const input = screen.getByRole('combobox');
      await userEvent.click(input);
      fireEvent.keyDown(input, { key: 'ArrowDown' });
      fireEvent.keyDown(input, { key: 'ArrowDown' });
      fireEvent.keyDown(input, { key: 'Home' });
      // activedescendant should point to first item
      const activeId = input.getAttribute('aria-activedescendant');
      expect(activeId).toContain('option-0');
    });

    it('navigates to last item with End', async () => {
      renderDropdown();
      const input = screen.getByRole('combobox');
      await userEvent.click(input);
      fireEvent.keyDown(input, { key: 'End' });
      const activeId = input.getAttribute('aria-activedescendant');
      expect(activeId).toContain(`option-${options.length - 1}`);
    });
  });

  describe('selection and clear', () => {
    it('calls onChange when an option is clicked', async () => {
      const { onChange } = renderDropdown();
      await userEvent.click(screen.getByRole('combobox'));
      fireEvent.mouseDown(screen.getByText('Cherry'));
      expect(onChange).toHaveBeenCalledWith('Cherry');
    });

    it('renders clear button when value is selected', () => {
      renderDropdown({ value: 'Apple' });
      expect(screen.getByRole('button', { name: 'Clear selection' })).toBeInTheDocument();
    });

    it('calls onChange(null) when clear button is clicked', () => {
      const { onChange } = renderDropdown({ value: 'Apple' });
      fireEvent.click(screen.getByRole('button', { name: 'Clear selection' }));
      expect(onChange).toHaveBeenCalledWith(null);
    });

    it('does not render clear button when value is null', () => {
      renderDropdown({ value: null });
      expect(screen.queryByRole('button', { name: 'Clear selection' })).toBeNull();
    });
  });

  describe('ARIA attributes', () => {
    it('sets aria-expanded=false when closed', () => {
      renderDropdown();
      expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false');
    });

    it('sets aria-expanded=true when open', async () => {
      renderDropdown();
      await userEvent.click(screen.getByRole('combobox'));
      expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'true');
    });

    it('sets aria-invalid when error prop is provided', () => {
      renderDropdown({ error: 'Error' });
      expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
    });
  });
});

// ── Utility function tests ──────────────────────────────────────────────────

describe('filterOptions', () => {
  it('returns all options when query is empty', () => {
    expect(filterOptions(['A', 'B', 'C'], '', (o) => o)).toEqual(['A', 'B', 'C']);
  });

  it('returns all options when query is whitespace', () => {
    expect(filterOptions(['A', 'B'], '   ', (o) => o)).toEqual(['A', 'B']);
  });

  it('filters case-insensitively', () => {
    expect(filterOptions(['Apple', 'BANANA', 'cherry'], 'A', (o) => o)).toEqual([
      'Apple',
      'BANANA',
    ]);
  });

  it('returns empty array when no match', () => {
    expect(filterOptions(['Apple', 'Banana'], 'xyz', (o) => o)).toEqual([]);
  });
});

describe('highlightMatch', () => {
  it('returns label as single string when query is empty', () => {
    const nodes = highlightMatch('Apple', '');
    expect(nodes).toEqual(['Apple']);
  });

  it('returns label when query has no match', () => {
    const nodes = highlightMatch('Apple', 'xyz');
    expect(nodes).toEqual(['Apple']);
  });

  it('wraps matching segment in mark element', () => {
    const nodes = highlightMatch('Apple', 'pp');
    expect(nodes[0]).toBe('A');
    expect(nodes[2]).toBe('le');
    const mark = nodes[1] as React.ReactElement;
    expect(mark.type).toBe('mark');
    expect(mark.props.children).toBe('pp');
  });
});
