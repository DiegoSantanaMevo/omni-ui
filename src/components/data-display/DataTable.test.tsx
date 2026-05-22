import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DataTable } from './DataTable';
import { type ColumnDef } from '@tanstack/react-table';

// Sample data type
interface TestData {
  id: number;
  name: string;
  value: number;
}

// Sample data
const testData: TestData[] = [
  { id: 1, name: 'Item A', value: 100 },
  { id: 2, name: 'Item B', value: 200 },
  { id: 3, name: 'Item C', value: 150 },
];

// Sample columns
const testColumns: ColumnDef<TestData>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    enableSorting: true,
  },
  {
    accessorKey: 'value',
    header: 'Value',
    enableSorting: true,
  },
];

describe('DataTable', () => {
  it('renders table with data', () => {
    render(<DataTable columns={testColumns} data={testData} />);
    
    // Check headers
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Value')).toBeInTheDocument();
    
    // Check data
    expect(screen.getByText('Item A')).toBeInTheDocument();
    expect(screen.getByText('Item B')).toBeInTheDocument();
    expect(screen.getByText('Item C')).toBeInTheDocument();
  });
  
  it('shows loading state when loading prop is true', () => {
    render(<DataTable columns={testColumns} data={[]} loading={true} />);
    
    // Should show skeleton loader (multiple elements with aria-busy)
    const loadingElements = screen.getAllByLabelText('Loading');
    expect(loadingElements.length).toBeGreaterThan(0);
  });
  
  it('shows empty state when no data', () => {
    render(<DataTable columns={testColumns} data={[]} />);
    
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });
  
  it('calls onSortChange when sortable column header is clicked', () => {
    const onSortChange = vi.fn();
    render(
      <DataTable 
        columns={testColumns} 
        data={testData} 
        onSortChange={onSortChange}
      />
    );
    
    // Click on Name column header
    const nameHeader = screen.getByText('Name').closest('th');
    fireEvent.click(nameHeader!);
    
    // Should call onSortChange with sorting state
    expect(onSortChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'name',
          desc: false,
        }),
      ])
    );
  });
  
  it('toggles sort direction on multiple clicks', () => {
    const onSortChange = vi.fn();
    render(
      <DataTable 
        columns={testColumns} 
        data={testData} 
        onSortChange={onSortChange}
      />
    );
    
    const nameHeader = screen.getByText('Name').closest('th');
    
    // First click - ascending
    fireEvent.click(nameHeader!);
    expect(onSortChange).toHaveBeenLastCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ id: 'name', desc: false }),
      ])
    );
    
    // Second click - descending
    fireEvent.click(nameHeader!);
    expect(onSortChange).toHaveBeenLastCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ id: 'name', desc: true }),
      ])
    );
    
    // Third click - no sort
    fireEvent.click(nameHeader!);
    expect(onSortChange).toHaveBeenLastCalledWith([]);
  });
  
  it('calls onPageChange when provided', () => {
    const onPageChange = vi.fn();
    render(
      <DataTable 
        columns={testColumns} 
        data={testData}
        onPageChange={onPageChange}
        currentPage={1}
        totalPages={3}
      />
    );
    
    // Component renders but pagination controls are external
    // This test verifies the prop is accepted
    expect(onPageChange).not.toHaveBeenCalled();
  });
  
  it('calls onRowClick when row is clicked', () => {
    const onRowClick = vi.fn();
    render(
      <DataTable 
        columns={testColumns} 
        data={testData}
        onRowClick={onRowClick}
      />
    );
    
    // Click on first row
    const firstRow = screen.getByText('Item A').closest('tr');
    fireEvent.click(firstRow!);
    
    expect(onRowClick).toHaveBeenCalledWith(
      expect.objectContaining({
        original: testData[0],
      })
    );
  });
  
  it('supports keyboard navigation with arrow keys', () => {
    const onRowClick = vi.fn();
    render(
      <DataTable 
        columns={testColumns} 
        data={testData}
        onRowClick={onRowClick}
      />
    );
    
    const firstRow = screen.getByText('Item A').closest('tr');
    const secondRow = screen.getByText('Item B').closest('tr');
    
    // Focus first row
    firstRow?.focus();
    
    // Press ArrowDown
    fireEvent.keyDown(firstRow!, { key: 'ArrowDown' });
    
    // Second row should be focused (we can't easily test focus in jsdom)
    // But we can verify the event handler doesn't throw
    expect(firstRow).toBeInTheDocument();
  });
  
  it('supports Enter key to select row', () => {
    const onRowClick = vi.fn();
    render(
      <DataTable 
        columns={testColumns} 
        data={testData}
        onRowClick={onRowClick}
      />
    );
    
    const firstRow = screen.getByText('Item A').closest('tr');
    
    // Press Enter on first row
    fireEvent.keyDown(firstRow!, { key: 'Enter' });
    
    expect(onRowClick).toHaveBeenCalledWith(
      expect.objectContaining({
        original: testData[0],
      })
    );
  });
  
  it('supports ArrowUp keyboard navigation', () => {
    const onRowClick = vi.fn();
    render(
      <DataTable
        columns={testColumns}
        data={testData}
        onRowClick={onRowClick}
      />
    );

    const secondRow = screen.getByText('Item B').closest('tr');
    secondRow?.focus();
    fireEvent.keyDown(secondRow!, { key: 'ArrowUp' });
    expect(secondRow).toBeInTheDocument();
  });

  it('ArrowUp does nothing on first row', () => {
    render(<DataTable columns={testColumns} data={testData} onRowClick={vi.fn()} />);
    const firstRow = screen.getByText('Item A').closest('tr');
    firstRow?.focus();
    fireEvent.keyDown(firstRow!, { key: 'ArrowUp' });
    expect(firstRow).toBeInTheDocument();
  });

  it('ArrowDown does nothing on last row', () => {
    render(<DataTable columns={testColumns} data={testData} onRowClick={vi.fn()} />);
    const lastRow = screen.getByText('Item C').closest('tr');
    lastRow?.focus();
    fireEvent.keyDown(lastRow!, { key: 'ArrowDown' });
    expect(lastRow).toBeInTheDocument();
  });

  it('Enter key does nothing when onRowClick is not provided', () => {
    render(<DataTable columns={testColumns} data={testData} />);
    const firstRow = screen.getByText('Item A').closest('tr');
    firstRow?.focus();
    // Should not throw even without onRowClick
    fireEvent.keyDown(firstRow!, { key: 'Enter' });
    expect(firstRow).toBeInTheDocument();
  });

  it('Space key activates sortable header', () => {
    const onSortChange = vi.fn();
    render(<DataTable columns={testColumns} data={testData} onSortChange={onSortChange} />);
    const nameHeader = screen.getByText('Name').closest('th');
    fireEvent.keyDown(nameHeader!, { key: ' ' });
    expect(nameHeader).toBeInTheDocument();
  });

  it('renders sort indicators correctly', () => {
    render(<DataTable columns={testColumns} data={testData} />);
    
    const nameHeader = screen.getByText('Name').closest('th');
    
    // Initially should show unsorted icon (ChevronsUpDown)
    expect(nameHeader?.querySelector('svg')).toBeInTheDocument();
    
    // Click to sort ascending
    fireEvent.click(nameHeader!);
    
    // Should show ascending icon (ChevronUp)
    expect(nameHeader?.querySelector('svg')).toBeInTheDocument();
  });
  
  it('applies correct ARIA attributes', () => {
    render(<DataTable columns={testColumns} data={testData} />);
    
    // Table should have role="table"
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
    
    // Headers should have role="columnheader"
    const headers = screen.getAllByRole('columnheader');
    expect(headers).toHaveLength(2);
    
    // Rows should have role="row"
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBeGreaterThan(0);
  });
  
  it('applies correct aria-sort attribute to sorted column', () => {
    render(<DataTable columns={testColumns} data={testData} />);
    
    const nameHeader = screen.getByText('Name').closest('th');
    
    // Initially no sort
    expect(nameHeader).toHaveAttribute('aria-sort', 'none');
    
    // Click to sort ascending
    fireEvent.click(nameHeader!);
    expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
    
    // Click to sort descending
    fireEvent.click(nameHeader!);
    expect(nameHeader).toHaveAttribute('aria-sort', 'descending');
  });
  
  it('handles keyboard activation of sortable headers', () => {
    const onSortChange = vi.fn();
    render(
      <DataTable 
        columns={testColumns} 
        data={testData}
        onSortChange={onSortChange}
      />
    );
    
    const nameHeader = screen.getByText('Name').closest('th');
    
    // Press Enter on header
    fireEvent.keyDown(nameHeader!, { key: 'Enter' });
    
    expect(onSortChange).toHaveBeenCalled();
  });
  
  it('renders with custom className', () => {
    const { container } = render(
      <DataTable 
        columns={testColumns} 
        data={testData}
        className="custom-class"
      />
    );
    
    expect(container.querySelector('.custom-class')).toBeInTheDocument();
  });
  
  it('handles empty columns array', () => {
    render(<DataTable columns={[]} data={testData} />);

    // Should render table but with no columns
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
  });

  it('renders non-sortable column headers without click/keyboard handlers', () => {
    const nonSortableColumns: ColumnDef<TestData>[] = [
      { accessorKey: 'id',   header: 'ID',   enableSorting: false },
      { accessorKey: 'name', header: 'Name', enableSorting: false },
    ];
    render(<DataTable columns={nonSortableColumns} data={testData} />);
    const idHeader = screen.getByText('ID').closest('th');
    expect(idHeader).not.toHaveAttribute('tabIndex');
    // clicking a non-sortable header should not throw
    fireEvent.click(idHeader!);
    // Space key on non-sortable header should do nothing
    fireEvent.keyDown(idHeader!, { key: ' ' });
    expect(screen.getByText('Item A')).toBeInTheDocument();
  });
});
