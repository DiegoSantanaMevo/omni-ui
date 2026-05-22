import React, { useRef } from 'react';
import { cn } from '@/utils/cn';

/**
 * Tab item configuration
 */
export interface TabItem {
  /**
   * Display label for the tab
   */
  label: string;
  
  /**
   * Unique value identifier for the tab
   */
  value: string;
  
  /**
   * Optional count badge displayed next to the label
   */
  count?: number;
}

/**
 * Props for the FilterTabs component
 */
export interface FilterTabsProps {
  /**
   * Array of tab items to display
   */
  tabs: TabItem[];
  
  /**
   * Currently active tab value
   */
  activeTab: string;
  
  /**
   * Callback invoked when a tab is selected
   * @param value - The value of the selected tab
   */
  onTabChange: (value: string) => void;
  
  /**
   * Additional CSS classes to apply to the container
   */
  className?: string;
}

/**
 * FilterTabs component for displaying pill-style filter tabs with count badges
 * 
 * @example
 * ```tsx
 * const [activeTab, setActiveTab] = useState('all');
 * 
 * <FilterTabs
 *   tabs={[
 *     { label: 'All', value: 'all', count: 42 },
 *     { label: 'Active', value: 'active', count: 28 },
 *     { label: 'Pending', value: 'pending', count: 14 }
 *   ]}
 *   activeTab={activeTab}
 *   onTabChange={setActiveTab}
 * />
 * ```
 * 
 * **Validates: Requirements 18.1-18.11**
 */
export const FilterTabs: React.FC<FilterTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className,
}) => {
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  
  // Handle keyboard navigation with arrow keys
  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
        break;
      case 'ArrowRight':
        event.preventDefault();
        nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
        break;
      case 'Home':
        event.preventDefault();
        nextIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    
    if (nextIndex !== null && tabsRef.current[nextIndex]) {
      const nextTab = tabs[nextIndex];
      if (nextTab) {
        tabsRef.current[nextIndex]?.focus();
        onTabChange(nextTab.value);
      }
    }
  };
  
  // Handle tab click
  const handleTabClick = (value: string) => {
    onTabChange(value);
  };
  
  return (
    <div
      className={cn('flex flex-wrap gap-2', className)}
      role="tablist"
      aria-label="Filter tabs"
    >
      {tabs.map((tab, index) => {
        const isActive = tab.value === activeTab;
        
        return (
          <button
            key={tab.value}
            ref={(el) => {
              tabsRef.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.value}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => handleTabClick(tab.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              // Base styles
              'inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors',
              'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500',
              // Active state
              isActive
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
            )}
          >
            {/* Label */}
            <span>{tab.label}</span>
            
            {/* Count badge */}
            {tab.count !== undefined && (
              <span
                className={cn(
                  'inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 rounded-full text-xs font-semibold',
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                )}
                aria-label={`${tab.count} items`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

FilterTabs.displayName = 'FilterTabs';
