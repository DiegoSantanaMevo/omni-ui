# @mevo-saude/admin-ui

A shared React component library providing reusable UI components for administrative panels across Mevo Saúde applications.

## Overview

The `@mevo-saude/admin-ui` library extracts generic UI components into a standalone npm package published to GitHub Packages, ensuring design consistency and eliminating code duplication across multiple admin dashboards.

## Features

- 🎨 **18 Production-Ready Components** - Data display, forms, feedback, and navigation components
- 🎯 **TypeScript First** - Full TypeScript 5 support with strict mode and comprehensive type definitions
- ♿ **Accessible** - WCAG-compliant components with ARIA labels, keyboard navigation, and focus management
- 📱 **Responsive** - Mobile-first design with Tailwind CSS 4 responsive utilities
- 🧪 **Well Tested** - Property-based testing, unit tests, and visual regression tests
- 📚 **Documented** - Comprehensive Storybook documentation with live examples

## Technology Stack

- **UI Framework**: React 19 with TypeScript 5
- **Styling**: Tailwind CSS 4 with CSS-based configuration
- **Build System**: Vite 5+ in library mode
- **Documentation**: Storybook 8
- **Testing**: Vitest 4, fast-check, @testing-library/react

## Installation

### Prerequisites

This library requires the following peer dependencies:

```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "@tanstack/react-table": "^8.0.0",
  "lucide-react": "^0.400.0"
}
```

### Install from GitHub Packages

1. Configure npm to use GitHub Packages for `@mevo-saude` scope:

```bash
# Create or edit ~/.npmrc
echo "@mevo-saude:registry=https://npm.pkg.github.com" >> ~/.npmrc
```

2. Authenticate with GitHub Packages (requires a GitHub personal access token with `read:packages` scope):

```bash
npm login --scope=@mevo-saude --registry=https://npm.pkg.github.com
```

3. Install the library:

```bash
npm install @mevo-saude/admin-ui
```

## Quick Start

### 1. Import Tailwind Styles

Import the library's Tailwind theme in your application's main CSS file:

```css
/* app.css or index.css */
@import '@mevo-saude/admin-ui/styles';
```

### 2. Configure Tailwind

Update your `tailwind.config.ts` to include the library's components in the content array:

```typescript
import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@mevo-saude/admin-ui/dist/**/*.js'
  ],
  // Import library's theme tokens (optional - for customization)
  presets: [
    require('@mevo-saude/admin-ui/theme')
  ]
} satisfies Config
```

### 3. Use Components

```tsx
import { Button, Modal, StatusBadge, DataTable } from '@mevo-saude/admin-ui'

function App() {
  return (
    <div>
      <StatusBadge variant="success" label="Active" />
      <Modal isOpen={true} onClose={() => {}} title="Welcome">
        <p>Hello from @mevo-saude/admin-ui!</p>
      </Modal>
    </div>
  )
}
```

## Available Components

### Data Display (5 components)
- **StatusBadge** - Colored status indicators with animated pulse dots
- **StatCard** - Metric cards with icons, trends, and variants
- **Timeline** - Vertical chronological event display
- **DataTable** - Sortable, paginated table with @tanstack/react-table
- **EmptyState** - Placeholder for empty lists with call-to-action

### Forms & Input (3 components)
- **Input** - Text input with label, error states, and validation
- **SearchableDropdown** - Filterable dropdown with keyboard navigation
- **FileDropZone** - Drag-and-drop file upload with validation

### Feedback (4 components)
- **Toast** - Temporary notification with auto-dismiss
- **SkeletonLoader** - Loading state placeholders (table/card/detail variants)
- **ErrorPanel** - Contextual error displays (404, 403, 500, network)
- **Modal** - Centered dialog with backdrop and focus trap

### Navigation & Layout (6 components)
- **SidePanel** - Slide-in drawer from right
- **ActionMenu** - Contextual dropdown menu for row actions
- **FilterTabs** - Pill-style tabs with count badges
- **Pagination** - Page navigation with smart ellipses
- **PageContainer** - Page wrapper with max-width and padding

## Design Tokens

The library provides design tokens for consistent styling:

### Colors
- **Primary**: Brand purple scale (50-900)
- **Status**: Success (green), Warning (amber), Error (red), Info (blue)

### Typography
- **Font Family**: Nunito with weights 400-900

### Animations
- **slide-in-right**: Slide-in animation for drawers
- **fade-scale-in**: Fade and scale animation for modals
- **pulse-dot**: Pulse animation for status indicators

## Customization

You can customize design tokens by extending the library's Tailwind preset:

```typescript
// tailwind.config.ts
export default {
  presets: [require('@mevo-saude/admin-ui/theme')],
  theme: {
    extend: {
      colors: {
        primary: {
          // Override primary color scale
          500: '#your-brand-color'
        }
      }
    }
  }
} satisfies Config
```

## Documentation

- **Storybook**: [Coming Soon] - Interactive component documentation
- **TypeScript Docs**: Full JSDoc comments on all components and props
- **Migration Guide**: See [MIGRATION.md](./MIGRATION.md) for migrating from local components

## Development

### Project Structure

```
omni-ui/
├── src/
│   ├── components/       # Component implementations
│   │   ├── data-display/
│   │   ├── forms/
│   │   ├── feedback/
│   │   └── navigation/
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── styles/          # Tailwind theme configuration
│   └── index.ts         # Main entry point
├── stories/             # Storybook stories
├── dist/                # Build output
└── package.json
```

### Build Commands

```bash
# Install dependencies
npm install

# Run Storybook for development
npm run storybook

# Build library
npm run build

# Run tests
npm run test

# Run property-based tests
npm run test:pbt

# Type check
npm run typecheck

# Lint
npm run lint
```

## Publishing

The library is automatically published to GitHub Packages when a new version tag is pushed:

```bash
# Update version
npm version patch|minor|major

# Push tag
git push --follow-tags

# GitHub Actions will automatically publish
```

## Contributing

1. Create a feature branch from `main`
2. Implement your changes with tests
3. Ensure all tests pass: `npm run test`
4. Create a pull request

### Branch Protection

The `main` branch is protected with the following rules:
- Require pull request reviews before merging
- Require status checks to pass (tests, build, lint)
- Require branches to be up to date before merging
- No direct pushes to `main`

## Accessibility

All components follow WCAG 2.1 Level AA guidelines:
- ✅ Keyboard navigation support
- ✅ ARIA labels and roles
- ✅ Focus management
- ✅ Screen reader compatibility
- ✅ Color contrast compliance

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## License

Proprietary - Mevo Saúde

## Support

For questions or issues, please contact the frontend team or create an issue in the repository.

---

**Version**: 0.1.0 (Development)  
**Status**: 🚧 In Development  
**Maintained by**: Mevo Saúde Frontend Team
