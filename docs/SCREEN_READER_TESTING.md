# Screen Reader Testing Guide

> **@mevo-saude/admin-ui** — Manual accessibility verification with VoiceOver (macOS)

## Overview

This guide documents how to manually test all interactive components with VoiceOver on macOS. Programmatic accessibility has already been verified through:

- **21 axe-core tests** — WCAG violation scanning for all components
- **28 keyboard/focus management tests** — Modal and SidePanel a11y tests
- **ARIA attribute coverage** — All components have proper roles, labels, and states

Manual screen reader testing validates that the *experience* is correct — that announcements make sense, focus order is logical, and interactions are discoverable.

---

## Prerequisites

1. **macOS** with VoiceOver installed (built-in)
2. **Safari** or **Chrome** (Safari has best VoiceOver support)
3. **Storybook running** locally: `npm run storybook`

### VoiceOver Quick Reference

| Action | Shortcut |
|--------|----------|
| Toggle VoiceOver on/off | `Cmd + F5` |
| Navigate next element | `VO + Right Arrow` (VO = Ctrl + Option) |
| Navigate previous element | `VO + Left Arrow` |
| Activate/click element | `VO + Space` |
| Read current element | `VO + F3` |
| Open rotor (landmarks, headings) | `VO + U` |
| Enter web area | `VO + Shift + Down Arrow` |
| Exit web area | `VO + Shift + Up Arrow` |

---

## Components to Test

### 1. Input (`src/components/forms/Input.tsx`)

**ARIA attributes in place:**
- `<label htmlFor>` associates label with input
- `aria-invalid` when error is present
- `aria-describedby` links to error message

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to input | "Email, text field" (label + role) |
| 2 | Focus input with error | "Email, text field, invalid entry" |
| 3 | Navigate to error message | "Invalid email, error message" |
| 4 | Focus disabled input | "Email, text field, dimmed" |

**Test in Storybook:** `Forms & Input > Input > Default`, `Error`, `Disabled`

---

### 2. SearchableDropdown (`src/components/forms/SearchableDropdown.tsx`)

**ARIA attributes in place:**
- `role="combobox"` on input
- `aria-expanded` (true/false)
- `aria-haspopup="listbox"`
- `aria-autocomplete="list"`
- `aria-controls` references listbox ID
- `aria-activedescendant` tracks highlighted option
- `role="listbox"` on dropdown
- `role="option"` on each item
- `aria-selected` on selected option

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to dropdown | "Fruit, combo box, collapsed" |
| 2 | Press Enter/Space to open | "Fruit, combo box, expanded, list box" |
| 3 | Type search text | Filtered options announced |
| 4 | Arrow down through options | "Apple, option, 1 of 3" |
| 5 | Press Enter to select | "Apple, selected" + dropdown collapses |
| 6 | Press Escape | "Combo box, collapsed" |
| 7 | Clear button | "Clear selection, button" |

**Test in Storybook:** `Forms & Input > SearchableDropdown > Default`

---

### 3. ActionMenu (`src/components/forms/ActionMenu.tsx`)

**ARIA attributes in place:**
- `aria-haspopup="true"` on trigger button
- `aria-expanded` on trigger
- `role="menu"` on dropdown
- `role="menuitem"` on each action
- Keyboard navigation with arrow keys

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to trigger | "Actions, popup button" |
| 2 | Press Enter to open | "Menu, 3 items" |
| 3 | Arrow down | "Edit, menu item" |
| 4 | Arrow down | "Delete, menu item" (danger variant) |
| 5 | Press Enter | Action fires, menu closes |
| 6 | Press Escape | Menu closes, focus returns to trigger |

**Test in Storybook:** `Forms & Input > ActionMenu > Default`

---

### 4. FileDropZone (`src/components/forms/FileDropZone.tsx`)

**ARIA attributes in place:**
- `role="button"` on drop zone
- `aria-label="Drop files here or click to select"`
- `aria-disabled` when disabled
- `aria-label` on remove buttons ("Remove filename.pdf")
- `role="alert"` on error list
- `aria-hidden="true"` on decorative icon

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to drop zone | "Drop files here or click to select, button" |
| 2 | Press Enter/Space | File picker opens |
| 3 | After file selected | "Selected files, list, filename.pdf" |
| 4 | Navigate to remove button | "Remove filename.pdf, button" |
| 5 | Invalid file dropped | Alert: "File errors" with error message |

**Test in Storybook:** `Forms & Input > FileDropZone > Default`

---

### 5. Modal (`src/components/feedback/Modal.tsx`)

**ARIA attributes in place:**
- `role="dialog"`
- `aria-modal="true"`
- `aria-labelledby` references title
- `aria-label="Close modal"` on close button
- `aria-hidden="true"` on backdrop
- Focus trap implemented
- Body scroll prevention

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Open modal | "Confirm Action, dialog" (title announced) |
| 2 | VoiceOver announces modal context | "Web dialog" or "dialog" |
| 3 | Tab through content | Focus stays within modal |
| 4 | Navigate to close button | "Close modal, button" |
| 5 | Press Escape | Modal closes, focus returns to trigger |
| 6 | Tab past last element | Focus wraps to first focusable element |

**Test in Storybook:** `Feedback > Modal > Default`

---

### 6. SidePanel (`src/components/navigation/SidePanel.tsx`)

**ARIA attributes in place:**
- `role="dialog"`
- `aria-modal="true"`
- `aria-labelledby` references title
- `aria-label="Close panel"` on close button
- `aria-hidden="true"` on backdrop
- Body scroll prevention

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Open panel | "Order Details, dialog" (title announced) |
| 2 | Navigate content | Focus stays within panel |
| 3 | Navigate to close button | "Close panel, button" |
| 4 | Press Escape | Panel closes, focus returns to trigger |

**Test in Storybook:** `Navigation & Layout > SidePanel > Default`

---

### 7. Toast (`src/components/feedback/Toast.tsx`)

**ARIA attributes in place:**
- `role="alert"` on each toast
- `aria-live="assertive"` for immediate announcement
- `aria-atomic="true"` (reads entire toast)
- `aria-label` with variant + message (e.g., "Success: Item saved")
- `aria-label="Dismiss notification"` on close button
- Container has `aria-live="polite"` and `aria-relevant="additions removals"`

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Trigger success toast | VoiceOver interrupts: "Success: Item saved successfully" |
| 2 | Trigger error toast | VoiceOver interrupts: "Error: Something went wrong" |
| 3 | Navigate to dismiss button | "Dismiss notification, button" |
| 4 | Toast auto-dismisses | VoiceOver announces removal (polite) |

**Test in Storybook:** `Feedback > Toast > All Variants`

---

### 8. FilterTabs (`src/components/navigation/FilterTabs.tsx`)

**ARIA attributes in place:**
- `role="tablist"` on container
- `aria-label="Filter tabs"` on container
- `role="tab"` on each tab
- `aria-selected` (true/false)
- `aria-controls` references tabpanel
- `tabIndex` management (active=0, inactive=-1)
- Count badge has `aria-label` ("5 items")

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to tab list | "Filter tabs, tab list" |
| 2 | Navigate to active tab | "All, selected, tab, 1 of 3" |
| 3 | Arrow right | "Active, tab, 2 of 3" |
| 4 | Tab with count | "Active, 5 items, tab" |
| 5 | Press Enter/Space | Tab activates, "selected" announced |

**Test in Storybook:** `Navigation & Layout > FilterTabs > With Counts`

---

### 9. Pagination (`src/components/navigation/Pagination.tsx`)

**ARIA attributes in place:**
- `role="navigation"` with `aria-label="Pagination"`
- `aria-label` on each page button ("Page 1", "Page 2")
- `aria-current="page"` on current page
- `aria-disabled` on disabled prev/next buttons
- `aria-label="Previous page"` / `"Next page"` on nav buttons

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to pagination | "Pagination, navigation" |
| 2 | Navigate to current page | "Page 3, current page, button" |
| 3 | Navigate to other page | "Page 5, button" |
| 4 | Navigate to disabled prev | "Previous page, dimmed, button" |
| 5 | Press Enter on page | Page changes, new current announced |

**Test in Storybook:** `Navigation & Layout > Pagination > Default`

---

### 10. DataTable (`src/components/data-display/DataTable.tsx`)

**ARIA attributes in place:**
- `role="table"` with `aria-label="Data table"`
- `role="columnheader"` on headers
- `aria-sort` on sortable columns ("ascending", "descending", "none")
- `role="row"` on each row
- `aria-selected` on focused row
- `role="cell"` on each cell
- `aria-hidden="true"` on sort indicator icons
- Keyboard navigation with arrow keys

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to table | "Data table, table, X rows, Y columns" |
| 2 | Navigate to sortable header | "Name, column header, sort ascending, button" |
| 3 | Activate sort | "Name, sorted descending" |
| 4 | Navigate rows with arrows | "Row 2, John Doe, john@example.com, Active" |
| 5 | Navigate cells | Individual cell content announced |

**Test in Storybook:** `Data Display > DataTable > Sortable`

---

### 11. StatusBadge (`src/components/data-display/StatusBadge.tsx`)

**ARIA attributes in place:**
- `role="status"`
- `aria-label` with descriptive text (e.g., "Status: Active")
- `aria-hidden="true"` on pulse dot (decorative)

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to badge | "Status: Active, status" |
| 2 | Error variant | "Status: Failed, status" |

**Test in Storybook:** `Data Display > StatusBadge > All Variants`

---

### 12. EmptyState (`src/components/data-display/EmptyState.tsx`)

**ARIA attributes in place:**
- `role="status"`
- `aria-label` with title text
- `aria-hidden="true"` on decorative icon

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to empty state | "No data found, status" |
| 2 | Navigate to action button | "Add item, button" |

**Test in Storybook:** `Data Display > EmptyState > With Action`

---

### 13. ErrorPanel (`src/components/feedback/ErrorPanel.tsx`)

**ARIA attributes in place:**
- `role="alert"`
- `aria-live="assertive"`
- `aria-hidden="true"` on decorative icon

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Panel renders | VoiceOver interrupts: "Resource not found" (assertive) |
| 2 | Navigate to action | "Retry, button" |

**Test in Storybook:** `Feedback > ErrorPanel > All Kinds`

---

### 14. SkeletonLoader (`src/components/feedback/SkeletonLoader.tsx`)

**ARIA attributes in place:**
- `role="status"` on SkeletonBlock
- `aria-busy="true"` on all skeleton containers
- `aria-label="Loading"` on SkeletonBlock

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to skeleton | "Loading, status, busy" |
| 2 | Content loads | Skeleton removed, real content announced |

**Test in Storybook:** `Feedback > SkeletonLoader > Table`

---

### 15. StatCard (`src/components/data-display/StatCard.tsx`)

**ARIA attributes in place:**
- `role="figure"`
- `aria-label` with title + value (e.g., "Revenue: R$ 1.200")
- `aria-hidden="true"` on decorative icon
- Trend icon has `aria-label` (e.g., "Trending up")

**What to verify:**

| Step | Action | Expected Announcement |
|------|--------|----------------------|
| 1 | Navigate to card | "Revenue: R$ 1.200, figure" |
| 2 | Navigate trend | "Trending up" or "Trending down" |

**Test in Storybook:** `Data Display > StatCard > With Trend`

---

## Testing Checklist

Use this checklist during manual testing sessions:

### General Checks (All Components)

- [ ] All interactive elements are reachable via Tab key
- [ ] Focus order follows visual layout (left-to-right, top-to-bottom)
- [ ] Focus ring is visible on all focused elements
- [ ] No content is skipped or unreachable
- [ ] Decorative elements are hidden from screen reader (`aria-hidden="true"`)
- [ ] All images/icons have text alternatives or are hidden

### Dialog Components (Modal, SidePanel)

- [ ] Opening dialog announces dialog title
- [ ] Focus moves into dialog on open
- [ ] Focus is trapped within dialog
- [ ] Escape key closes dialog
- [ ] Focus returns to trigger element on close
- [ ] Background content is not reachable while dialog is open

### Form Components (Input, SearchableDropdown, FileDropZone)

- [ ] Labels are announced with their inputs
- [ ] Error messages are announced when present
- [ ] Required state is communicated
- [ ] Disabled state is communicated ("dimmed")
- [ ] Instructions/hints are announced via `aria-describedby`

### Live Regions (Toast, ErrorPanel)

- [ ] New toasts interrupt current reading (assertive)
- [ ] Toast content is fully read (atomic)
- [ ] Error panels announce immediately on render
- [ ] Dismissed toasts are announced as removed

### Navigation (FilterTabs, Pagination, ActionMenu)

- [ ] Current selection/page is announced
- [ ] Arrow key navigation works within widget
- [ ] Disabled items are announced as disabled
- [ ] Menu items announce their role

---

## Programmatic Verification Summary

The following has been verified through automated tests (tasks 32.1–32.5):

| Verification | Tests | Status |
|-------------|-------|--------|
| axe-core WCAG scan (all components) | 21 tests | ✅ Pass |
| Modal keyboard navigation | 5 tests | ✅ Pass |
| Modal focus management | 6 tests | ✅ Pass |
| SidePanel keyboard navigation | 4 tests | ✅ Pass |
| SidePanel focus management | 9 tests | ✅ Pass |
| ARIA roles verified | All components | ✅ Pass |
| ARIA labels verified | All components | ✅ Pass |
| Focus ring styling | Tailwind ring utilities | ✅ Implemented |

---

## Known Limitations

1. **Focus trap in Modal/SidePanel** — Implemented via event listeners; VoiceOver's virtual cursor may behave differently from keyboard Tab. Verify that VO+Arrow does not escape the dialog.

2. **Toast auto-dismiss** — VoiceOver may not finish reading a toast before it auto-dismisses. Consider increasing duration or pausing auto-dismiss when VoiceOver is active.

3. **DataTable keyboard navigation** — Arrow key navigation is custom; VoiceOver's table navigation mode (VO+Arrow) may conflict. Test both modes.

4. **SearchableDropdown** — `aria-activedescendant` support varies across screen readers. Verify that highlighted option is announced on arrow key navigation.

---

## Running Tests

```bash
# Run all automated accessibility tests
npm test -- --run src/test/accessibility.test.tsx

# Run Modal/SidePanel a11y tests
npm test -- --run src/components/feedback/Modal.a11y.test.tsx
npm test -- --run src/components/navigation/SidePanel.a11y.test.tsx

# Start Storybook for manual testing
npm run storybook
```

---

## References

- [VoiceOver User Guide](https://support.apple.com/guide/voiceover/welcome/mac)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [axe-core Rules](https://dequeuniversity.com/rules/axe/)
- [WCAG 2.1 Success Criteria](https://www.w3.org/WAI/WCAG21/quickref/)
