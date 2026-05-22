# Changelog

All notable changes to `@mevo-saude/admin-ui` are documented here.

## [0.4.0] — 2026-05-20

### Features
- **PageContainer** — centered layout wrapper with preset and custom max-width
- **ActionMenu** — three-dot dropdown with ARIA menu pattern and keyboard navigation
- **FileDropZone** — drag-and-drop file upload with type/size validation
- **ErrorPanel** — four error kinds (not-found, forbidden, server-error, network-error)

### Tests
- Phase 5 property-based tests: Properties 3 (file type) and 4 (file size) with fast-check
- Accessibility audit with jest-axe covering all 18 components

## [0.3.0] — 2026-05-20

### Features
- **EmptyState** — placeholder for empty data states with optional icon and action
- **SkeletonLoader** — table, card, and detail loading variants (stories + tests added)
- **StatCard** — KPI metric card with 5 variants and trend indicators
- **Timeline** — chronological event list, auto-sorted newest-first
- **SearchableDropdown** — combobox with ARIA pattern, keyboard navigation, and match highlighting

### Tests
- Property-based tests (Properties 1 & 2): `filterOptions` and `highlightMatch`

## [0.2.0] — Initial P1 release

### Features
- **FilterTabs** — pill-style tab navigation with count badges
- **Pagination** — smart ellipsis pagination with keyboard support
- **SidePanel** — 440px slide-in drawer with focus trap
- **DataTable** — TanStack Table integration with server-side sort/pagination

## [0.1.0] — Initial P0 release

### Features
- **Input** — accessible form input with forwardRef
- **StatusBadge** — colored status indicators with animated pulse dot
- **Modal** — focus-trapped dialog with backdrop and size variants
- **Toast / useToast / ToastProvider** — notification system with stacking
