/**
 * @mevo-saude/admin-ui
 * Shared React component library for administrative panels
 * 
 * @packageDocumentation
 */

// Import Tailwind CSS theme
import './styles/theme.css'

// Library version
export const version = '1.0.0-rc'

// Utilities
export { cn } from './utils'

// Forms
export { Input, type InputProps } from './components/forms/Input'
export { SearchableDropdown, type SearchableDropdownProps, filterOptions, highlightMatch } from './components/forms/SearchableDropdown'
export { ActionMenu, type ActionMenuProps, type ActionItem, type ActionVariant } from './components/forms/ActionMenu'
export { FileDropZone, type FileDropZoneProps, type FileValidationError, validateFileType, validateFileSize } from './components/forms/FileDropZone'

// Data Display
export { StatusBadge, type StatusBadgeProps, type StatusVariant, type StatusSize } from './components/data-display/StatusBadge'
export { DataTable, type DataTableProps } from './components/data-display/DataTable'
export { EmptyState, type EmptyStateProps, type EmptyStateAction } from './components/data-display/EmptyState'
export { StatCard, type StatCardProps, type StatCardVariant, type StatCardTrend } from './components/data-display/StatCard'
export { Timeline, type TimelineProps, type TimelineItem, type TimelineVariant } from './components/data-display/Timeline'

// Feedback
export { Modal, type ModalProps, type ModalSize } from './components/feedback/Modal'
export { SkeletonLoader, SkeletonBlock, type SkeletonLoaderProps } from './components/feedback/SkeletonLoader'
export { ErrorPanel, type ErrorPanelProps, type ErrorKind, type ErrorPanelAction } from './components/feedback/ErrorPanel'
export { 
  ToastProvider, 
  useToast, 
  type ToastVariant, 
  type ToastItem, 
  type ToastOptions 
} from './components/feedback/Toast'

// Navigation
export { FilterTabs, type FilterTabsProps, type TabItem } from './components/navigation/FilterTabs'
export { Pagination, type PaginationProps, calculatePaginationRange } from './components/navigation/Pagination'
export { SidePanel, type SidePanelProps } from './components/navigation/SidePanel'
export { PageContainer, type PageContainerProps } from './components/navigation/PageContainer'


