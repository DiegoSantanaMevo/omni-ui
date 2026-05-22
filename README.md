# @mevo-saude/admin-ui

Shared React component library for administrative panels across Mevo Saúde applications.

- **18 components** — forms, data display, feedback, navigation
- **TypeScript-first** — full generics support (e.g. `SearchableDropdown<T>`)
- **Tailwind CSS 4** — ships a CSS theme, works alongside your Tailwind setup
- **Accessible** — ARIA patterns audited with axe-core; keyboard navigation throughout
- **Tree-shakeable** — ESM-only, `sideEffects: ["**/*.css"]`
- **< 25 KB gzip** (full library, all dependencies external)

---

## Installation

```bash
npm install @mevo-saude/admin-ui
```

Published to [GitHub Packages](https://github.com/mevo-saude/omni-ui/packages). You need a `.npmrc` that points the `@mevo-saude` scope at the registry:

```
@mevo-saude:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

### Peer dependencies

```bash
npm install react react-dom lucide-react @tanstack/react-table
```

| Package | Version |
|---------|---------|
| `react` | `^19.0.0` |
| `react-dom` | `^19.0.0` |
| `lucide-react` | `^0.400.0` |
| `@tanstack/react-table` | `^8.0.0` |

---

## Setup

### 1. Import styles

In your app entry (e.g. `main.tsx` or `_app.tsx`):

```ts
import '@mevo-saude/admin-ui/styles';
```

### 2. TypeScript config

The library requires `moduleResolution: "bundler"` (or `"node16"`/`"nodenext"`):

```json
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "jsx": "react-jsx"
  }
}
```

### 3. Tailwind CSS 4 (if using Tailwind in your app)

The library's CSS theme uses custom properties under the `--color-primary-*` namespace. To avoid conflicts, ensure your Tailwind config does not redefine those tokens:

```css
/* your app's CSS — import lib styles first */
@import '@mevo-saude/admin-ui/styles';
@import 'tailwindcss';
```

---

## Design tokens

All tokens are CSS custom properties defined inside a Tailwind 4 `@theme` block. Override any token in your app's global CSS **after** importing the lib styles.

### Color tokens

#### Primary (brand purple scale)

| Token | Default | Usage |
|-------|---------|-------|
| `--color-primary-50` | `#f5f3ff` | Hover backgrounds, light fills |
| `--color-primary-100` | `#ede9fe` | Active tab backgrounds |
| `--color-primary-200` | `#ddd6fe` | Borders, dividers |
| `--color-primary-300` | `#c4b5fd` | Disabled states |
| `--color-primary-400` | `#a78bfa` | Secondary icons |
| `--color-primary-500` | `#8b5cf6` | Main brand — focus rings, accents |
| `--color-primary-600` | `#7c3aed` | Primary buttons, active links |
| `--color-primary-700` | `#6d28d9` | Button hover |
| `--color-primary-800` | `#5b21b6` | Button active/pressed |
| `--color-primary-900` | `#4c1d95` | Dark text on light backgrounds |

#### Status colors

| Token | Default | Used by |
|-------|---------|---------|
| `--color-success` | `#10b981` | `StatusBadge variant="success"`, `StatCard variant="success"`, `ErrorPanel` |
| `--color-warning` | `#f59e0b` | `StatusBadge variant="warning"`, `StatCard variant="warning"` |
| `--color-error` | `#ef4444` | `StatusBadge variant="error"`, `StatCard variant="error"`, error states |
| `--color-info` | `#3b82f6` | `StatusBadge variant="info"`, `StatCard variant="info"` |

### Typography tokens

| Token | Default | Note |
|-------|---------|------|
| `--font-family-sans` | `'Nunito', system-ui, sans-serif` | Applied globally via Tailwind `font-sans` |
| `--font-weight-normal` | `400` | |
| `--font-weight-medium` | `600` | |
| `--font-weight-semibold` | `700` | |
| `--font-weight-bold` | `800` | |
| `--font-weight-extrabold` | `900` | |

> Nunito is not bundled — load it from Google Fonts or your font service:
> ```html
> <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
> ```

### Animation tokens

| Token | Default | Used by |
|-------|---------|---------|
| `--animate-slide-in-right` | `slide-in-right 0.3s ease-out` | `SidePanel` open animation |
| `--animate-fade-scale-in` | `fade-scale-in 0.2s ease-out` | `Modal` open animation |
| `--animate-pulse-dot` | `pulse-dot 2s infinite` | `StatusBadge` processing pulse dot |

### Overriding tokens

Override any token after importing the lib styles. Example — swap the brand color to teal:

```css
/* globals.css */
@import '@mevo-saude/admin-ui/styles';
@import 'tailwindcss';

:root {
  --color-primary-500: #14b8a6;
  --color-primary-600: #0d9488;
  --color-primary-700: #0f766e;
}
```

All components that reference `primary-*` tokens will pick up the new color automatically.

---

## Components

### Forms

#### `Input`

```tsx
import { Input } from '@mevo-saude/admin-ui';

<Input
  label="Email"
  type="email"
  placeholder="user@example.com"
  error="Invalid email"
  helperText="We'll never share your email"
/>
```

Props: `label?`, `error?`, `helperText?`, `className?`, all standard `<input>` attributes.

---

#### `SearchableDropdown<T>`

Generic combobox with filtering and keyboard navigation (ARIA combobox pattern).

```tsx
import { SearchableDropdown } from '@mevo-saude/admin-ui';

type Seller = { id: string; name: string };

<SearchableDropdown<Seller>
  options={sellers}
  value={selected}
  onChange={setSeller}
  getOptionLabel={(s) => s.name}
  getOptionValue={(s) => s.id}
  placeholder="Search sellers…"
/>
```

Named exports: `filterOptions<T>()`, `highlightMatch()`.

---

#### `ActionMenu`

Contextual action menu triggered by a "⋮" icon button (ARIA menu pattern).

```tsx
import { ActionMenu, type ActionItem } from '@mevo-saude/admin-ui';

const actions: ActionItem[] = [
  { label: 'Edit',   onClick: () => {} },
  { label: 'Delete', onClick: () => {}, variant: 'danger' },
];

<ActionMenu items={actions} />
```

---

#### `FileDropZone`

Drag-and-drop file upload with type/size validation.

```tsx
import { FileDropZone } from '@mevo-saude/admin-ui';

<FileDropZone
  accept="image/*,.pdf"
  maxSize={5 * 1024 * 1024}   // 5 MB
  multiple
  onFilesChange={setFiles}
/>
```

Named exports: `validateFileType(file, accept)`, `validateFileSize(file, maxSize)`.

---

### Data Display

#### `StatusBadge`

```tsx
import { StatusBadge } from '@mevo-saude/admin-ui';

<StatusBadge variant="success" size="md">Active</StatusBadge>
```

Variants: `default` | `success` | `warning` | `error` | `info`.  
Sizes: `sm` | `md` | `lg`.

---

#### `DataTable<TData>`

Full-featured table built on `@tanstack/react-table`.

```tsx
import { DataTable } from '@mevo-saude/admin-ui';
import { createColumnHelper } from '@tanstack/react-table';

const col = createColumnHelper<User>();
const columns = [
  col.accessor('name',  { header: 'Name' }),
  col.accessor('email', { header: 'Email' }),
];

<DataTable
  data={users}
  columns={columns}
  isLoading={loading}
  emptyMessage="No users found"
  pagination={{ pageIndex, pageSize, total, onPageChange }}
/>
```

---

#### `EmptyState`

```tsx
import { EmptyState } from '@mevo-saude/admin-ui';

<EmptyState
  title="No results"
  description="Try adjusting your filters."
  action={{ label: 'Clear filters', onClick: clearFilters }}
/>
```

---

#### `StatCard`

```tsx
import { StatCard } from '@mevo-saude/admin-ui';

<StatCard
  title="Total Orders"
  value="1,234"
  trend="up"
  trendValue="+12%"
  variant="success"
/>
```

Variants: `default` | `success` | `warning` | `error` | `info`.  
Trends: `up` | `down` | `neutral`.

---

#### `Timeline`

Auto-sorts events newest-first. Timestamps can be `Date` objects or ISO strings.

```tsx
import { Timeline, type TimelineItem } from '@mevo-saude/admin-ui';

const events: TimelineItem[] = [
  { id: '1', timestamp: new Date(), title: 'Order placed' },
  { id: '2', timestamp: '2024-01-15T10:00:00Z', title: 'Payment confirmed', variant: 'success' },
];

<Timeline items={events} />
```

---

### Feedback

#### `Modal`

```tsx
import { Modal } from '@mevo-saude/admin-ui';

<Modal
  isOpen={open}
  onClose={() => setOpen(false)}
  title="Confirm deletion"
  size="md"
  closeOnEscape
  closeOnBackdropClick
>
  <p>This action cannot be undone.</p>
</Modal>
```

Sizes: `sm` | `md` | `lg` | `xl` | `full`.

---

#### `SkeletonLoader`

```tsx
import { SkeletonLoader, SkeletonBlock } from '@mevo-saude/admin-ui';

// Pre-built layouts
<SkeletonLoader variant="table" rows={5} />
<SkeletonLoader variant="card" />
<SkeletonLoader variant="detail" />

// Custom
<SkeletonBlock className="h-8 w-48" />
```

---

#### `ErrorPanel`

```tsx
import { ErrorPanel } from '@mevo-saude/admin-ui';

<ErrorPanel
  kind="not-found"
  action={{ label: 'Go back', onClick: () => router.back() }}
/>
```

Kinds: `not-found` | `forbidden` | `server-error` | `network-error`.  
Each kind ships a default title and message you can override.

---

#### `Toast`

Provider-based toast notifications.

```tsx
// Wrap your app
import { ToastProvider } from '@mevo-saude/admin-ui';
<ToastProvider><App /></ToastProvider>

// In any component
import { useToast } from '@mevo-saude/admin-ui';
const { toast } = useToast();
toast({ message: 'Saved!', variant: 'success', duration: 3000 });
```

Variants: `success` | `error` | `warning` | `info` | `default`.

---

### Navigation

#### `FilterTabs`

```tsx
import { FilterTabs, type TabItem } from '@mevo-saude/admin-ui';

const tabs: TabItem[] = [
  { label: 'All',    value: 'all',    count: 42 },
  { label: 'Active', value: 'active', count: 18 },
];

<FilterTabs tabs={tabs} activeTab="all" onTabChange={setTab} />
```

---

#### `Pagination`

```tsx
import { Pagination } from '@mevo-saude/admin-ui';

<Pagination
  currentPage={1}
  totalPages={10}
  onPageChange={setPage}
/>
```

Named export: `calculatePaginationRange(current, total, delta?)`.

---

#### `SidePanel`

```tsx
import { SidePanel } from '@mevo-saude/admin-ui';

<SidePanel isOpen={open} onClose={() => setOpen(false)} title="Order Details">
  <p>Panel content here</p>
</SidePanel>
```

---

#### `PageContainer`

Responsive page wrapper with configurable max-width.

```tsx
import { PageContainer } from '@mevo-saude/admin-ui';

// Named breakpoints
<PageContainer maxWidth="lg" padding>
  <h1>Page title</h1>
</PageContainer>

// Custom width
<PageContainer maxWidth="960px">…</PageContainer>
```

Breakpoints: `sm` (640px) | `md` (768px) | `lg` (1024px) | `xl` (1280px) | `2xl` (1536px) | `full`.  
Default: `1200px`.

---

## Utilities

### `cn(...inputs)`

Combines `clsx` and `tailwind-merge` for conditional class merging:

```ts
import { cn } from '@mevo-saude/admin-ui';
cn('px-4 py-2', isActive && 'bg-primary-600 text-white')
```

---

## Versioning

This library follows [Conventional Commits](https://www.conventionalcommits.org/) and [Semantic Versioning](https://semver.org/).

| Version | Status |
|---------|--------|
| `0.4.x` | Current — 18 components, stable API |
| `0.3.x` | Phase 3 — navigation + pagination |
| `0.2.x` | Phase 2 — data display + forms |
| `0.1.0` | Initial release |

Releases are managed with [`release-it`](https://github.com/release-it/release-it):

```bash
npm run release:patch   # 0.4.0 → 0.4.1
npm run release:minor   # 0.4.0 → 0.5.0
npm run release:major   # 0.4.0 → 1.0.0
npm run release:dry     # preview without publishing
```

---

## Development

```bash
git clone https://github.com/mevo-saude/omni-ui.git
cd omni-ui
npm install

npm run dev           # Vite dev server
npm run storybook     # Storybook on :6006
npm run test          # Vitest unit tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report (80% thresholds)
npm run test:a11y     # axe accessibility audit
npm run test:types    # tsd type tests
npm run typecheck     # TypeScript check
npm run lint          # ESLint
npm run build         # Production build → dist/
npm run check:tree-shaking  # Verify tree-shaking works
```

---

## License

PROPRIETARY — Mevo Saúde. All rights reserved.
