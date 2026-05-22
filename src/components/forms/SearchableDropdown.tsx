import React, {
  useState,
  useRef,
  useId,
  useCallback,
  useMemo,
  useEffect,
} from 'react';
import { ChevronDown, X } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * Filters options whose label contains the query string (case-insensitive).
 */
export function filterOptions<T>(
  options: T[],
  query: string,
  getLabel: (option: T) => string
): T[] {
  if (!query.trim()) return options;
  const lower = query.toLowerCase();
  return options.filter((o) => getLabel(o).toLowerCase().includes(lower));
}

/**
 * Returns an array of React nodes with matching parts wrapped in <mark>.
 * Preserves original casing of the option label.
 */
export function highlightMatch(label: string, query: string): React.ReactNode[] {
  if (!query.trim()) return [label];
  const lower = label.toLowerCase();
  const queryLower = query.toLowerCase();
  const idx = lower.indexOf(queryLower);
  if (idx === -1) return [label];
  return [
    label.slice(0, idx),
    <mark key="match" className="bg-primary-100 text-primary-800 rounded-sm">
      {label.slice(idx, idx + query.length)}
    </mark>,
    label.slice(idx + query.length),
  ];
}

/**
 * Props for the SearchableDropdown component
 */
export interface SearchableDropdownProps<T> {
  /** List of options to display */
  options: T[];
  /** Currently selected value (null when nothing is selected) */
  value: T | null;
  /** Callback invoked when the user selects or clears a value */
  onChange: (value: T | null) => void;
  /** Returns the display string for a given option */
  getOptionLabel: (option: T) => string;
  /** Returns a stable unique key for each option */
  getOptionKey?: (option: T) => string | number;
  /** Input placeholder text */
  placeholder?: string;
  /** Disables the component */
  disabled?: boolean;
  /** Label displayed above the input */
  label?: string;
  /** Error message displayed below the input */
  error?: string;
  /** Additional CSS classes for the root element */
  className?: string;
}

/**
 * SearchableDropdown component — a combobox with type-ahead filtering and keyboard navigation.
 *
 * Implements the ARIA combobox pattern with `role="combobox"` on the input,
 * `role="listbox"` on the dropdown, and `role="option"` on each item.
 *
 * @example
 * ```tsx
 * <SearchableDropdown
 *   options={sellers}
 *   value={selectedSeller}
 *   onChange={setSelectedSeller}
 *   getOptionLabel={(s) => s.name}
 *   placeholder="Search sellers..."
 * />
 * ```
 */
export function SearchableDropdown<T>({
  options,
  value,
  onChange,
  getOptionLabel,
  getOptionKey,
  placeholder = 'Search...',
  disabled = false,
  label,
  error,
  className,
}: SearchableDropdownProps<T>): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const id = useId();
  const inputId = `${id}-input`;
  const listId = `${id}-listbox`;
  const getItemId = (index: number) => `${id}-option-${index}`;

  const filtered = useMemo(
    () => filterOptions(options, query, getOptionLabel),
    [options, query, getOptionLabel]
  );

  // Reset active index when filter changes
  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex >= 0 && listRef.current) {
      const item = listRef.current.children[activeIndex] as HTMLElement | undefined;
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen]);

  const openDropdown = useCallback(() => {
    if (!disabled) {
      setIsOpen(true);
      setQuery('');
      setActiveIndex(-1);
    }
  }, [disabled]);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setActiveIndex(-1);
  }, []);

  const selectOption = useCallback(
    (option: T) => {
      onChange(option);
      closeDropdown();
      inputRef.current?.blur();
    },
    [onChange, closeDropdown]
  );

  const clearSelection = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange(null);
      setQuery('');
      inputRef.current?.focus();
    },
    [onChange]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!isOpen) {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDropdown();
        }
        return;
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setActiveIndex((prev) => Math.min(prev + 1, filtered.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setActiveIndex((prev) => Math.max(prev - 1, -1));
          break;
        case 'Home':
          e.preventDefault();
          setActiveIndex(filtered.length > 0 ? 0 : -1);
          break;
        case 'End':
          e.preventDefault();
          setActiveIndex(filtered.length > 0 ? filtered.length - 1 : -1);
          break;
        case 'Enter':
          e.preventDefault();
          if (activeIndex >= 0 && filtered[activeIndex]) {
            selectOption(filtered[activeIndex]);
          }
          break;
        case 'Escape':
          e.preventDefault();
          closeDropdown();
          inputRef.current?.blur();
          break;
        case 'Tab':
          closeDropdown();
          break;
      }
    },
    [isOpen, filtered, activeIndex, openDropdown, selectOption, closeDropdown]
  );

  const displayValue = isOpen
    ? query
    : value !== null && value !== undefined
      ? getOptionLabel(value)
      : '';

  return (
    <div ref={rootRef} className={cn('relative w-full', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}

      {/* Trigger / input */}
      <div
        className={cn(
          'relative flex items-center rounded-lg border bg-white transition-colors',
          error ? 'border-red-400' : 'border-gray-300',
          !disabled && 'hover:border-gray-400',
          isOpen && !error && 'border-primary-500 ring-1 ring-primary-500',
          disabled && 'bg-gray-50 cursor-not-allowed opacity-60'
        )}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-activedescendant={activeIndex >= 0 ? getItemId(activeIndex) : undefined}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          disabled={disabled}
          placeholder={value === null || value === undefined ? placeholder : undefined}
          value={displayValue}
          className="flex-1 bg-transparent px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none cursor-default"
          readOnly={!isOpen}
          onFocus={openDropdown}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <div className="flex items-center pr-2 gap-1">
          {value !== null && value !== undefined && !disabled && (
            <button
              type="button"
              onClick={clearSelection}
              aria-label="Clear selection"
              className="p-0.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <ChevronDown
            className={cn(
              'w-4 h-4 text-gray-400 transition-transform duration-200',
              isOpen && 'rotate-180'
            )}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Error message */}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}

      {/* Dropdown */}
      {isOpen && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label ?? placeholder}
          className="absolute z-50 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg max-h-60 overflow-y-auto py-1"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-sm text-gray-500 text-center" role="option" aria-selected={false}>
              No results found
            </li>
          ) : (
            filtered.map((option, index) => {
              const optionLabel = getOptionLabel(option);
              const key = getOptionKey ? getOptionKey(option) : optionLabel;
              const isSelected = value !== null && value !== undefined && getOptionLabel(value) === optionLabel;
              const isActive = index === activeIndex;

              return (
                <li
                  key={key}
                  id={getItemId(index)}
                  role="option"
                  aria-selected={isSelected}
                  className={cn(
                    'px-3 py-2 text-sm cursor-pointer transition-colors',
                    isActive && 'bg-primary-50 text-primary-900',
                    !isActive && isSelected && 'bg-primary-50/50 font-medium',
                    !isActive && !isSelected && 'text-gray-900 hover:bg-gray-50'
                  )}
                  onMouseDown={(e) => {
                    e.preventDefault(); // prevent input blur before click fires
                    selectOption(option);
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  {highlightMatch(optionLabel, query)}
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}

SearchableDropdown.displayName = 'SearchableDropdown';
