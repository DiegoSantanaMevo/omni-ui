import React, {
  useState,
  useRef,
  useId,
  useCallback,
  useEffect,
} from 'react';
import { MoreVertical } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * Visual variant for a menu action
 */
export type ActionVariant = 'default' | 'danger';

/**
 * A single action item in the ActionMenu
 */
export interface ActionItem {
  /** Display label */
  label: string;
  /** Optional icon rendered before the label */
  icon?: React.ReactNode;
  /**
   * Visual variant — 'danger' renders the item in red
   * @default 'default'
   */
  variant?: ActionVariant;
  /** Click handler */
  onClick: () => void;
  /** Disables this specific action */
  disabled?: boolean;
}

/**
 * Props for the ActionMenu component
 */
export interface ActionMenuProps {
  /** List of actions to display in the dropdown */
  actions: ActionItem[];
  /** Accessible label for the trigger button */
  triggerLabel?: string;
  /** Additional CSS classes for the root element */
  className?: string;
}

/**
 * ActionMenu renders a three-dot trigger button that opens a dropdown menu of actions.
 * Supports keyboard navigation (↑↓/Home/End/Enter/Escape) and the ARIA menu pattern.
 *
 * @example
 * ```tsx
 * <ActionMenu
 *   actions={[
 *     { label: 'Edit', icon: <PencilIcon />, onClick: handleEdit },
 *     { label: 'Delete', icon: <TrashIcon />, variant: 'danger', onClick: handleDelete },
 *   ]}
 * />
 * ```
 */
export const ActionMenu: React.FC<ActionMenuProps> = ({
  actions,
  triggerLabel = 'Open actions menu',
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const id = useId();
  const menuId = `${id}-menu`;
  const getItemId = (i: number) => `${id}-item-${i}`;

  const enabledIndexes = actions
    .map((a, i) => (a.disabled ? -1 : i))
    .filter((i) => i !== -1);

  const openMenu = useCallback(() => {
    setIsOpen(true);
    setActiveIndex(-1);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
  }, []);

  // Close when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, closeMenu]);

  // Focus first item when menu opens
  useEffect(() => {
    if (isOpen && menuRef.current) {
      const firstEnabled = menuRef.current.querySelector<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])');
      firstEnabled?.focus();
    }
  }, [isOpen]);

  const navigateNext = useCallback(() => {
    setActiveIndex((prev) => {
      const currentPos = enabledIndexes.indexOf(prev);
      const nextPos = Math.min(currentPos + 1, enabledIndexes.length - 1);
      return enabledIndexes[nextPos] ?? enabledIndexes[0] ?? -1;
    });
  }, [enabledIndexes]);

  const navigatePrev = useCallback(() => {
    setActiveIndex((prev) => {
      const currentPos = enabledIndexes.indexOf(prev);
      const prevPos = currentPos <= 0 ? enabledIndexes.length - 1 : currentPos - 1;
      return enabledIndexes[prevPos] ?? -1;
    });
  }, [enabledIndexes]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openMenu();
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        navigateNext();
        break;
      case 'ArrowUp':
        e.preventDefault();
        navigatePrev();
        break;
      case 'Home':
        e.preventDefault();
        setActiveIndex(enabledIndexes[0] ?? -1);
        break;
      case 'End':
        e.preventDefault();
        setActiveIndex(enabledIndexes[enabledIndexes.length - 1] ?? -1);
        break;
      case 'Escape':
        e.preventDefault();
        closeMenu();
        triggerRef.current?.focus();
        break;
      case 'Tab':
        closeMenu();
        break;
    }
  };

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex >= 0 && menuRef.current) {
      const item = menuRef.current.querySelector<HTMLElement>(`#${getItemId(activeIndex)}`);
      item?.focus();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return (
    <div ref={rootRef} className={cn('relative inline-block', className)}>
      {/* Trigger button */}
      <button
        ref={triggerRef}
        type="button"
        aria-label={triggerLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
      >
        <MoreVertical className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <ul
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={triggerLabel}
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 z-50 mt-1 min-w-[160px] rounded-lg border border-gray-200 bg-white shadow-lg py-1 focus:outline-none"
        >
          {actions.map((action, index) => {
            const isDanger = action.variant === 'danger';
            const isDisabled = action.disabled ?? false;
            const isActive = index === activeIndex;

            return (
              <li key={index} role="none">
                <button
                  id={getItemId(index)}
                  role="menuitem"
                  type="button"
                  disabled={isDisabled}
                  aria-disabled={isDisabled}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => {
                    if (!isDisabled) {
                      action.onClick();
                      closeMenu();
                      triggerRef.current?.focus();
                    }
                  }}
                  onMouseEnter={() => !isDisabled && setActiveIndex(index)}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2 text-sm text-left transition-colors',
                    isDanger
                      ? 'text-red-600 hover:bg-red-50 focus:bg-red-50'
                      : 'text-gray-700 hover:bg-gray-50 focus:bg-gray-50',
                    isDisabled && 'opacity-40 cursor-not-allowed',
                    'focus:outline-none'
                  )}
                >
                  {action.icon && (
                    <span className="w-4 h-4 flex-shrink-0" aria-hidden="true">
                      {action.icon}
                    </span>
                  )}
                  {action.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

ActionMenu.displayName = 'ActionMenu';
