/**
 * Accessibility audit — Task 32
 * Runs axe-core against every component to catch WCAG violations.
 */
import { describe, it, expect, beforeAll } from 'vitest';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { expect as jestExpect } from 'vitest';

// Extend vitest's expect with jest-axe matcher
jestExpect.extend(toHaveNoViolations);

// ── Forms ─────────────────────────────────────────────────────────────────
import { Input } from '../components/forms/Input';
import { SearchableDropdown } from '../components/forms/SearchableDropdown';
import { ActionMenu } from '../components/forms/ActionMenu';
import { FileDropZone } from '../components/forms/FileDropZone';

// ── Data Display ──────────────────────────────────────────────────────────
import { StatusBadge } from '../components/data-display/StatusBadge';
import { EmptyState } from '../components/data-display/EmptyState';
import { StatCard } from '../components/data-display/StatCard';
import { Timeline, type TimelineItem } from '../components/data-display/Timeline';

// ── Feedback ──────────────────────────────────────────────────────────────
import { Modal } from '../components/feedback/Modal';
import { SkeletonLoader, SkeletonBlock } from '../components/feedback/SkeletonLoader';
import { ErrorPanel } from '../components/feedback/ErrorPanel';
import { ToastProvider } from '../components/feedback/Toast';

// ── Navigation ────────────────────────────────────────────────────────────
import { FilterTabs } from '../components/navigation/FilterTabs';
import { Pagination } from '../components/navigation/Pagination';
import { PageContainer } from '../components/navigation/PageContainer';

const timelineItems: TimelineItem[] = [
  { id: '1', timestamp: '2024-01-01', title: 'Created', variant: 'info' },
  { id: '2', timestamp: '2024-01-02', title: 'Approved', variant: 'success' },
];

const tabs = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active', count: 5 },
];

describe('Accessibility audit (axe-core)', () => {
  describe('Forms', () => {
    it('Input — no violations', async () => {
      const { container } = render(
        <Input label="Email" placeholder="name@example.com" />
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Input with error — no violations', async () => {
      const { container } = render(
        <Input label="Email" error="Invalid email" />
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('SearchableDropdown — no violations', async () => {
      const { container } = render(
        <SearchableDropdown
          options={['Apple', 'Banana', 'Cherry']}
          value={null}
          onChange={() => {}}
          getOptionLabel={(o) => o}
          label="Fruit"
          placeholder="Search..."
        />
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('ActionMenu (closed) — no violations', async () => {
      const { container } = render(
        <ActionMenu
          actions={[
            { label: 'Edit', onClick: () => {} },
            { label: 'Delete', variant: 'danger', onClick: () => {} },
          ]}
        />
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('FileDropZone — no violations', async () => {
      const { container } = render(
        <FileDropZone onFilesSelected={() => {}} accept="image/*" maxSize={5_000_000} />
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });

  describe('Data Display', () => {
    it('StatusBadge (success) — no violations', async () => {
      const { container } = render(<StatusBadge variant="success" label="Active" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('StatusBadge (error) — no violations', async () => {
      const { container } = render(<StatusBadge variant="error" label="Failed" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('EmptyState — no violations', async () => {
      const { container } = render(
        <EmptyState
          title="No data"
          description="Nothing here."
          action={{ label: 'Retry', onClick: () => {} }}
        />
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('StatCard — no violations', async () => {
      const { container } = render(
        <StatCard title="Revenue" value="R$ 1.200" variant="success" trend="up" trendLabel="+5%" />
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Timeline — no violations', async () => {
      const { container } = render(<Timeline items={timelineItems} />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });

  describe('Feedback', () => {
    it('SkeletonLoader (table) — no violations', async () => {
      const { container } = render(<SkeletonLoader variant="table" rows={2} />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('SkeletonLoader (card) — no violations', async () => {
      const { container } = render(<SkeletonLoader variant="card" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('SkeletonBlock — no violations', async () => {
      const { container } = render(<SkeletonBlock className="h-8 w-32" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('ErrorPanel (not-found) — no violations', async () => {
      const { container } = render(
        <ErrorPanel kind="not-found" action={{ label: 'Go back', onClick: () => {} }} />
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('ErrorPanel (server-error) — no violations', async () => {
      const { container } = render(<ErrorPanel kind="server-error" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('ErrorPanel (forbidden) — no violations', async () => {
      const { container } = render(<ErrorPanel kind="forbidden" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('ErrorPanel (network-error) — no violations', async () => {
      const { container } = render(<ErrorPanel kind="network-error" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('ToastProvider — no violations', async () => {
      const { container } = render(
        <ToastProvider>
          <div>App content</div>
        </ToastProvider>
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });

  describe('Navigation', () => {
    it('FilterTabs — no violations', async () => {
      // aria-controls must reference existing tabpanel elements in the DOM
      const { container } = render(
        <div>
          <FilterTabs tabs={tabs} activeTab="all" onTabChange={() => {}} />
          {tabs.map((tab) => (
            <div
              key={tab.value}
              id={`tabpanel-${tab.value}`}
              role="tabpanel"
              aria-label={tab.label}
            />
          ))}
        </div>
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Pagination — no violations', async () => {
      const { container } = render(
        <Pagination currentPage={3} totalPages={10} onPageChange={() => {}} />
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('PageContainer — no violations', async () => {
      const { container } = render(
        <PageContainer maxWidth="xl">
          <p>Content</p>
        </PageContainer>
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
