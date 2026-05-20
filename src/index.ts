/**
 * @mevo-saude/admin-ui
 * Shared React component library for administrative panels
 * 
 * @packageDocumentation
 */

// Import Tailwind CSS theme
import './styles/theme.css'

// Library version
export const version = '0.2.0'

// Utilities
export { cn } from './utils'

// Components will be exported here as they are implemented
// Forms
export { Input, type InputProps } from './components/forms/Input'

// Data Display
export { StatusBadge, type StatusBadgeProps, type StatusVariant, type StatusSize } from './components/data-display/StatusBadge'
export { DataTable, type DataTableProps } from './components/data-display/DataTable'

// Feedback
export { Modal, type ModalProps, type ModalSize } from './components/feedback/Modal'
export { SkeletonLoader, SkeletonBlock, type SkeletonLoaderProps } from './components/feedback/SkeletonLoader'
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

// Example:
// export { SidePanel } from './components/navigation/SidePanel'
// export { DataTable } from './components/data-display/DataTable'
// export { EmptyState } from './components/data-display/EmptyState'
// export { SkeletonLoader, SkeletonBlock } from './components/data-display/SkeletonLoader'
// export { StatCard } from './components/data-display/StatCard'
// export { Timeline } from './components/data-display/Timeline'
// export { SearchableDropdown } from './components/forms/SearchableDropdown'
// export { PageContainer } from './components/navigation/PageContainer'
// export { ActionMenu } from './components/forms/ActionMenu'
// export { FileDropZone } from './components/forms/FileDropZone'
// export { ErrorPanel } from './components/feedback/ErrorPanel'

// Test exports removed for v0.1.0 production release


