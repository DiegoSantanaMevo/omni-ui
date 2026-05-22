import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type Row,
} from '@tanstack/react-table';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { cn } from '../../utils';
import { SkeletonLoader } from '../feedback/SkeletonLoader';

/**
 * Props for the DataTable component
 */
export interface DataTableProps<TData> {
  /**
   * Column definitions for the table
   */
  columns: ColumnDef<TData>[];
  
  /**
   * Array of data objects to display in the table
   */
  data: TData[];
  
  /**
   * Whether the table is in a loading state
   * When true, displays SkeletonLoader
   */
  loading?: boolean;
  
  /**
   * Callback invoked when sort state changes (for server-side sorting)
   * @param sortState - Current sorting state
   */
  onSortChange?: (sortState: SortingState) => void;
  
  /**
   * Callback invoked when page changes (for server-side pagination)
   * @param page - New page number (1-indexed)
   */
  onPageChange?: (page: number) => void;
  
  /**
   * Number of rows per page
   * @default 10
   */
  pageSize?: number;
  
  /**
   * Total number of pages (for server-side pagination)
   */
  totalPages?: number;
  
  /**
   * Current page number (1-indexed, for server-side pagination)
   */
  currentPage?: number;
  
  /**
   * Additional CSS classes for the table container
   */
  className?: string;
  
  /**
   * Callback invoked when a row is selected
   * @param row - The selected row
   */
  onRowClick?: (row: Row<TData>) => void;
}

/**
 * DataTable component for displaying tabular data with sorting and pagination
 * 
 * Built on @tanstack/react-table, this component provides a flexible and accessible
 * table with support for server-side sorting and pagination. Features include:
 * - Sortable column headers with visual indicators
 * - Keyboard navigation for row selection
 * - Horizontal scroll for mobile responsiveness
 * - Loading states with SkeletonLoader
 * - ARIA attributes for accessibility
 * 
 * @example
 * ```tsx
 * const columns: ColumnDef<User>[] = [
 *   {
 *     accessorKey: 'name',
 *     header: 'Name',
 *     enableSorting: true,
 *   },
 *   {
 *     accessorKey: 'email',
 *     header: 'Email',
 *   },
 * ];
 * 
 * <DataTable
 *   columns={columns}
 *   data={users}
 *   loading={isLoading}
 *   onSortChange={handleSortChange}
 * />
 * ```
 */
export function DataTable<TData>({
  columns,
  data,
  loading = false,
  onSortChange,
  onPageChange,
  pageSize = 10,
  className,
  onRowClick,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [selectedRowIndex, setSelectedRowIndex] = React.useState<number>(-1);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: (updater) => {
      const newSorting = typeof updater === 'function' ? updater(sorting) : updater;
      setSorting(newSorting);
      onSortChange?.(newSorting);
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualSorting: !!onSortChange, // Use manual sorting if callback provided
    manualPagination: !!onPageChange, // Use manual pagination if callback provided
  });

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent, rowIndex: number) => {
    const rows = table.getRowModel().rows;
    
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (rowIndex < rows.length - 1) {
          setSelectedRowIndex(rowIndex + 1);
          // Focus the next row
          const nextRow = document.querySelector(`[data-row-index="${rowIndex + 1}"]`) as HTMLElement;
          nextRow?.focus();
        }
        break;
        
      case 'ArrowUp':
        event.preventDefault();
        if (rowIndex > 0) {
          setSelectedRowIndex(rowIndex - 1);
          // Focus the previous row
          const prevRow = document.querySelector(`[data-row-index="${rowIndex - 1}"]`) as HTMLElement;
          prevRow?.focus();
        }
        break;
        
      case 'Enter':
      case ' ':
        event.preventDefault();
        const row = rows[rowIndex];
        if (onRowClick && row) {
          onRowClick(row);
        }
        break;
    }
  };

  // Show loading state
  if (loading) {
    return <SkeletonLoader variant="table" rows={pageSize} />;
  }

  return (
    <div className={cn('w-full', className)}>
      {/* Horizontal scroll container for mobile responsiveness */}
      <div className="overflow-x-auto">
        <table 
          className="w-full border-collapse"
          role="table"
          aria-label="Data table"
        >
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-gray-200">
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sortDirection = header.column.getIsSorted();
                  
                  return (
                    <th
                      key={header.id}
                      className={cn(
                        'px-4 py-3 text-left text-sm font-semibold text-gray-700 bg-gray-50',
                        canSort && 'cursor-pointer select-none hover:bg-gray-100'
                      )}
                      onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                      onKeyDown={canSort ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          header.column.getToggleSortingHandler()?.(e as any);
                        }
                      } : undefined}
                      tabIndex={canSort ? 0 : undefined}
                      role="columnheader"
                      aria-sort={
                        sortDirection === 'asc' ? 'ascending' :
                        sortDirection === 'desc' ? 'descending' :
                        canSort ? 'none' : undefined
                      }
                    >
                      <div className="flex items-center gap-2">
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                        
                        {/* Sort indicator */}
                        {canSort && (
                          <span className="text-gray-400" aria-hidden="true">
                            {sortDirection === 'asc' ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : sortDirection === 'desc' ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronsUpDown className="w-4 h-4" />
                            )}
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td 
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-gray-500"
                >
                  No data available
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row, rowIndex) => (
                <tr
                  key={row.id}
                  data-row-index={rowIndex}
                  className={cn(
                    'border-b border-gray-100 transition-colors',
                    onRowClick && 'cursor-pointer hover:bg-gray-50',
                    selectedRowIndex === rowIndex && 'bg-primary-50'
                  )}
                  onClick={() => onRowClick?.(row)}
                  onKeyDown={(e) => handleKeyDown(e, rowIndex)}
                  tabIndex={onRowClick ? 0 : undefined}
                  role="row"
                  aria-selected={selectedRowIndex === rowIndex}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-4 py-3 text-sm text-gray-900"
                      role="cell"
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

DataTable.displayName = 'DataTable';
