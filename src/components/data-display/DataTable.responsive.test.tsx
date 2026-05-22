import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DataTable } from './DataTable';
import { type ColumnDef } from '@tanstack/react-table';

/**
 * Responsive behavior tests for DataTable component.
 * Validates: Requirements 7.12, 25.2
 *
 * Verifies that DataTable supports horizontal scrolling on mobile viewports
 * by applying overflow-x-auto to the scroll container.
 */

interface TestData {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

const testData: TestData[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'Inactive' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'Active' },
];

const wideColumns: ColumnDef<TestData>[] = [
  { accessorKey: 'id', header: 'ID', enableSorting: true },
  { accessorKey: 'name', header: 'Name', enableSorting: true },
  { accessorKey: 'email', header: 'Email', enableSorting: false },
  { accessorKey: 'role', header: 'Role', enableSorting: false },
  { accessorKey: 'status', header: 'Status', enableSorting: false },
];

describe('DataTable - Responsive Behavior', () => {
  it('has overflow-x-auto class on scroll container for horizontal scrolling', () => {
    const { container } = render(
      <DataTable columns={wideColumns} data={testData} />
    );

    const scrollContainer = container.querySelector('.overflow-x-auto');
    expect(scrollContainer).toBeInTheDocument();
  });

  it('wraps the table element inside the scroll container', () => {
    const { container } = render(
      <DataTable columns={wideColumns} data={testData} />
    );

    const scrollContainer = container.querySelector('.overflow-x-auto');
    const table = scrollContainer?.querySelector('table');
    expect(table).toBeInTheDocument();
  });

  it('table maintains proper structure with thead and tbody inside scroll container', () => {
    const { container } = render(
      <DataTable columns={wideColumns} data={testData} />
    );

    const scrollContainer = container.querySelector('.overflow-x-auto');
    const table = scrollContainer?.querySelector('table');

    expect(table?.querySelector('thead')).toBeInTheDocument();
    expect(table?.querySelector('tbody')).toBeInTheDocument();
  });

  it('headers remain part of the table structure (visible during scroll)', () => {
    render(<DataTable columns={wideColumns} data={testData} />);

    // All column headers should be rendered within the same scrollable container
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Role')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();

    // Headers should be inside <th> elements
    const headers = screen.getAllByRole('columnheader');
    expect(headers).toHaveLength(5);
  });

  it('table has w-full class to ensure it fills the scroll container', () => {
    const { container } = render(
      <DataTable columns={wideColumns} data={testData} />
    );

    const table = container.querySelector('table');
    expect(table?.className).toContain('w-full');
  });

  it('data rows are rendered inside the scrollable area', () => {
    const { container } = render(
      <DataTable columns={wideColumns} data={testData} />
    );

    const scrollContainer = container.querySelector('.overflow-x-auto');
    const rows = scrollContainer?.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(3);
  });

  it('scroll container is a direct child of the outer wrapper', () => {
    const { container } = render(
      <DataTable columns={wideColumns} data={testData} />
    );

    // The outer wrapper has w-full class
    const outerWrapper = container.firstElementChild as HTMLElement;
    expect(outerWrapper?.className).toContain('w-full');

    // The scroll container should be a direct child of the outer wrapper
    const directChildren = Array.from(outerWrapper.children);
    const scrollContainer = directChildren.find(
      (child) => child.classList.contains('overflow-x-auto')
    );
    expect(scrollContainer).toBeDefined();
  });
});
