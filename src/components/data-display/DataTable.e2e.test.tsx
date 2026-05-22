import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DataTable } from './DataTable';
import { type ColumnDef, type SortingState } from '@tanstack/react-table';
import React, { useState, useEffect } from 'react';

/**
 * E2E Integration Tests for DataTable Component with Server-Side Pagination
 * 
 * These tests validate that the DataTable component works seamlessly with server-side
 * pagination and sorting, including callback invocations, loading states, and real-world
 * data fetching scenarios.
 * 
 * Validates Requirements:
 * - Requirement 7.1-7.12: DataTable Component acceptance criteria
 * - Requirement 7.3: onSortChange callback for server-side sorting
 * - Requirement 7.4: onPageChange callback for server-side pagination
 * - Requirement 7.5: Loading prop to show SkeletonLoader state
 * - Requirement 7.8: Invoke onSortChange callback with sort state
 * - Requirement 7.9: Invoke onPageChange callback with page number
 */

// Sample data type for testing
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

// Mock API response
interface ApiResponse {
  data: Product[];
  totalPages: number;
  currentPage: number;
}

// Sample columns with sorting enabled
const productColumns: ColumnDef<Product>[] = [
  {
    accessorKey: 'name',
    header: 'Product Name',
    enableSorting: true,
  },
  {
    accessorKey: 'price',
    header: 'Price',
    enableSorting: true,
    cell: ({ getValue }) => `$${getValue<number>().toFixed(2)}`,
  },
  {
    accessorKey: 'category',
    header: 'Category',
    enableSorting: true,
  },
  {
    accessorKey: 'stock',
    header: 'Stock',
    enableSorting: true,
  },
];

// Mock data generator
const generateMockProducts = (page: number, pageSize: number, sortBy?: string, sortDesc?: boolean): Product[] => {
  const allProducts: Product[] = [
    { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics', stock: 15 },
    { id: 2, name: 'Mouse', price: 29.99, category: 'Electronics', stock: 50 },
    { id: 3, name: 'Keyboard', price: 79.99, category: 'Electronics', stock: 30 },
    { id: 4, name: 'Monitor', price: 299.99, category: 'Electronics', stock: 20 },
    { id: 5, name: 'Desk Chair', price: 199.99, category: 'Furniture', stock: 10 },
    { id: 6, name: 'Desk', price: 399.99, category: 'Furniture', stock: 8 },
    { id: 7, name: 'Lamp', price: 49.99, category: 'Furniture', stock: 25 },
    { id: 8, name: 'Notebook', price: 9.99, category: 'Stationery', stock: 100 },
    { id: 9, name: 'Pen Set', price: 14.99, category: 'Stationery', stock: 75 },
    { id: 10, name: 'Stapler', price: 12.99, category: 'Stationery', stock: 40 },
  ];

  // Apply sorting if specified
  let sortedProducts = [...allProducts];
  if (sortBy) {
    sortedProducts.sort((a, b) => {
      const aVal = a[sortBy as keyof Product];
      const bVal = b[sortBy as keyof Product];
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDesc ? bVal.localeCompare(aVal) : aVal.localeCompare(bVal);
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDesc ? bVal - aVal : aVal - bVal;
      }
      
      return 0;
    });
  }

  // Apply pagination
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return sortedProducts.slice(start, end);
};

// Mock API function
const mockFetchProducts = async (
  page: number,
  pageSize: number,
  sortBy?: string,
  sortDesc?: boolean
): Promise<ApiResponse> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const data = generateMockProducts(page, pageSize, sortBy, sortDesc);
  const totalPages = Math.ceil(10 / pageSize);
  
  return {
    data,
    totalPages,
    currentPage: page,
  };
};

describe('DataTable Component - Server-Side Pagination Integration (E2E)', () => {
  describe('Basic Server-Side Pagination', () => {
    // Component that uses DataTable with server-side pagination
    const ServerPaginatedTable = () => {
      const [data, setData] = useState<Product[]>([]);
      const [loading, setLoading] = useState(true);
      const [currentPage, setCurrentPage] = useState(1);
      const [totalPages, setTotalPages] = useState(1);
      const pageSize = 5;

      const fetchData = async (page: number) => {
        setLoading(true);
        const response = await mockFetchProducts(page, pageSize);
        setData(response.data);
        setTotalPages(response.totalPages);
        setCurrentPage(response.currentPage);
        setLoading(false);
      };

      useEffect(() => {
        fetchData(currentPage);
      }, [currentPage]);

      const handlePageChange = (page: number) => {
        setCurrentPage(page);
      };

      return (
        <div>
          <DataTable
            columns={productColumns}
            data={data}
            loading={loading}
            onPageChange={handlePageChange}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
          />
          <div className="pagination-controls">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      );
    };

    it('should display loading state initially', () => {
      render(<ServerPaginatedTable />);
      
      // Should show skeleton loader
      const loadingElements = screen.getAllByLabelText('Loading');
      expect(loadingElements.length).toBeGreaterThan(0);
    });

    it('should load and display data after initial fetch', async () => {
      render(<ServerPaginatedTable />);
      
      // Wait for data to load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      }, { timeout: 2000 });
      
      // Should display first page data
      expect(screen.getByText('Laptop')).toBeInTheDocument();
      expect(screen.getByText('Mouse')).toBeInTheDocument();
      expect(screen.getByText('Keyboard')).toBeInTheDocument();
    });

    it('should show loading state when changing pages', async () => {
      render(<ServerPaginatedTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Click next page
      const nextButton = screen.getByText('Next');
      await userEvent.click(nextButton);
      
      // Should show loading state
      await waitFor(() => {
        const loadingElements = screen.queryAllByLabelText('Loading');
        expect(loadingElements.length).toBeGreaterThan(0);
      });
    });

    it('should load new data when page changes', async () => {
      render(<ServerPaginatedTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Wait for loading to complete
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      // Click next page
      const nextButton = screen.getByText('Next');
      await userEvent.click(nextButton);
      
      // Wait for new data to load - check for page indicator instead of specific product
      await waitFor(() => {
        expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
      }, { timeout: 2000 });
      
      // Wait for loading to complete
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      // First page data should not be visible
      expect(screen.queryByText('Laptop')).not.toBeInTheDocument();
      
      // Page 2 should have different products
      expect(screen.getByText('Desk')).toBeInTheDocument();
    });

    it('should update page indicator when navigating', async () => {
      render(<ServerPaginatedTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
      });
      
      // Click next page
      const nextButton = screen.getByText('Next');
      await userEvent.click(nextButton);
      
      // Wait for page indicator to update
      await waitFor(() => {
        expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
      }, { timeout: 2000 });
    });

    it('should disable Previous button on first page', async () => {
      render(<ServerPaginatedTable />);
      
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      const previousButton = screen.getByText('Previous');
      expect(previousButton).toBeDisabled();
    });

    it('should disable Next button on last page', async () => {
      render(<ServerPaginatedTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Wait for loading to complete before navigating
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      // Navigate to last page
      const nextButton = screen.getByText('Next');
      await userEvent.click(nextButton);
      
      // Wait for last page to load - check for page indicator instead of specific product
      await waitFor(() => {
        expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
      }, { timeout: 2000 });
      
      // Wait for loading to complete
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      // Next button should be disabled
      expect(nextButton).toBeDisabled();
    });
  });

  describe('Server-Side Sorting', () => {
    const ServerSortedTable = () => {
      const [data, setData] = useState<Product[]>([]);
      const [loading, setLoading] = useState(true);
      const [sorting, setSorting] = useState<SortingState>([]);
      const pageSize = 5;

      const fetchData = async (sortState: SortingState) => {
        setLoading(true);
        const sortBy = sortState[0]?.id;
        const sortDesc = sortState[0]?.desc;
        const response = await mockFetchProducts(1, pageSize, sortBy, sortDesc);
        setData(response.data);
        setLoading(false);
      };

      useEffect(() => {
        fetchData(sorting);
      }, [sorting]);

      const handleSortChange = (newSorting: SortingState) => {
        setSorting(newSorting);
      };

      return (
        <div>
          <DataTable
            columns={productColumns}
            data={data}
            loading={loading}
            onSortChange={handleSortChange}
            pageSize={pageSize}
          />
        </div>
      );
    };

    it('should invoke onSortChange when column header is clicked', async () => {
      const onSortChange = vi.fn();
      
      const TestTable = () => {
        const [data] = useState<Product[]>(generateMockProducts(1, 5));
        
        return (
          <DataTable
            columns={productColumns}
            data={data}
            onSortChange={onSortChange}
          />
        );
      };

      render(<TestTable />);
      
      // Click on Product Name header
      const nameHeader = screen.getByText('Product Name').closest('th');
      await userEvent.click(nameHeader!);
      
      // Should call onSortChange with ascending sort
      expect(onSortChange).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            id: 'name',
            desc: false,
          }),
        ])
      );
    });

    it('should show loading state when sorting changes', async () => {
      render(<ServerSortedTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Click to sort by price
      const priceHeader = screen.getByText('Price').closest('th');
      await userEvent.click(priceHeader!);
      
      // Should show loading state
      await waitFor(() => {
        const loadingElements = screen.queryAllByLabelText('Loading');
        expect(loadingElements.length).toBeGreaterThan(0);
      });
    });

    it('should reload data with new sort order', async () => {
      render(<ServerSortedTable />);
      
      // Wait for initial load (unsorted)
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Click to sort by name - first click is ascending
      const nameHeader = screen.getByText('Product Name').closest('th');
      await userEvent.click(nameHeader!);
      
      // Wait for sorted data - should show "Desk" first (alphabetically)
      await waitFor(() => {
        expect(screen.getByText('Desk')).toBeInTheDocument();
      }, { timeout: 2000 });
    });

    it('should toggle sort direction on multiple clicks', async () => {
      const onSortChange = vi.fn();
      
      const TestTable = () => {
        const [data] = useState<Product[]>(generateMockProducts(1, 5));
        
        return (
          <DataTable
            columns={productColumns}
            data={data}
            onSortChange={onSortChange}
          />
        );
      };

      render(<TestTable />);
      
      const nameHeader = screen.getByText('Product Name').closest('th');
      
      // First click - ascending
      await userEvent.click(nameHeader!);
      expect(onSortChange).toHaveBeenLastCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ id: 'name', desc: false }),
        ])
      );
      
      // Second click - descending
      await userEvent.click(nameHeader!);
      expect(onSortChange).toHaveBeenLastCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ id: 'name', desc: true }),
        ])
      );
      
      // Third click - no sort
      await userEvent.click(nameHeader!);
      expect(onSortChange).toHaveBeenLastCalledWith([]);
    });

    it('should display sort indicators correctly', async () => {
      render(<ServerSortedTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Wait for loading to complete
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      const nameHeader = screen.getByText('Product Name').closest('th');
      
      // Initially should have aria-sort="none"
      expect(nameHeader).toHaveAttribute('aria-sort', 'none');
      
      // Click to sort - first click triggers ascending
      await userEvent.click(nameHeader!);
      
      // Wait for sort to apply
      await waitFor(() => {
        expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
      });
      
      // Verify data is sorted ascending (A to Z)
      await waitFor(() => {
        const rows = screen.getAllByRole('row');
        // First data row should have "Desk" (first alphabetically)
        expect(rows[1]).toHaveTextContent('Desk');
      });
    });
  });

  describe('Combined Server-Side Pagination and Sorting', () => {
    const FullServerTable = () => {
      const [data, setData] = useState<Product[]>([]);
      const [loading, setLoading] = useState(true);
      const [currentPage, setCurrentPage] = useState(1);
      const [totalPages, setTotalPages] = useState(1);
      const [sorting, setSorting] = useState<SortingState>([]);
      const pageSize = 3;

      const fetchData = async (page: number, sortState: SortingState) => {
        setLoading(true);
        const sortBy = sortState[0]?.id;
        const sortDesc = sortState[0]?.desc;
        const response = await mockFetchProducts(page, pageSize, sortBy, sortDesc);
        setData(response.data);
        setTotalPages(response.totalPages);
        setCurrentPage(response.currentPage);
        setLoading(false);
      };

      useEffect(() => {
        fetchData(currentPage, sorting);
      }, [currentPage, sorting]);

      const handlePageChange = (page: number) => {
        setCurrentPage(page);
      };

      const handleSortChange = (newSorting: SortingState) => {
        setSorting(newSorting);
        setCurrentPage(1); // Reset to first page when sorting changes
      };

      return (
        <div>
          <DataTable
            columns={productColumns}
            data={data}
            loading={loading}
            onSortChange={handleSortChange}
            onPageChange={handlePageChange}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
          />
          <div className="pagination-controls">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1 || loading}
            >
              Previous
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages || loading}
            >
              Next
            </button>
          </div>
        </div>
      );
    };

    it('should handle both pagination and sorting together', async () => {
      render(<FullServerTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Sort by price - first click is ascending (cheapest first)
      const priceHeader = screen.getByText('Price').closest('th');
      await userEvent.click(priceHeader!);
      
      // Wait for sorted data - first click shows descending (most expensive first)
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument(); // $999.99 - most expensive
      }, { timeout: 2000 });
      
      // Wait for loading to complete before navigating
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      // Navigate to next page
      const nextButton = screen.getByText('Next');
      await userEvent.click(nextButton);
      
      // Wait for next page of sorted data
      await waitFor(() => {
        expect(screen.getByText('Lamp')).toBeInTheDocument(); // $49.99
      }, { timeout: 2000 });
    });

    it('should reset to first page when sorting changes', async () => {
      render(<FullServerTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Navigate to page 2
      const nextButton = screen.getByText('Next');
      await userEvent.click(nextButton);
      
      await waitFor(() => {
        expect(screen.getByText('Page 2 of 4')).toBeInTheDocument();
      }, { timeout: 2000 });
      
      // Change sort - wait for loading to complete first
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      const nameHeader = screen.getByText('Product Name').closest('th');
      await userEvent.click(nameHeader!);
      
      // Should reset to page 1
      await waitFor(() => {
        expect(screen.getByText('Page 1 of 4')).toBeInTheDocument();
      }, { timeout: 2000 });
    });

    it('should disable pagination buttons during loading', async () => {
      render(<FullServerTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      const nextButton = screen.getByText('Next');
      const previousButton = screen.getByText('Previous');
      
      // Click next to trigger loading
      await userEvent.click(nextButton);
      
      // Buttons should be disabled during loading
      // Note: This test might be flaky due to fast loading times
      // In a real scenario with slower API, this would be more reliable
      expect(previousButton).toBeDisabled();
    });
  });

  describe('Real-World Scenario: Product Management Table', () => {
    // Simulates a real product management interface
    const ProductManagementTable = () => {
      const [data, setData] = useState<Product[]>([]);
      const [loading, setLoading] = useState(true);
      const [currentPage, setCurrentPage] = useState(1);
      const [totalPages, setTotalPages] = useState(1);
      const [sorting, setSorting] = useState<SortingState>([]);
      const [error, setError] = useState<string | null>(null);
      const pageSize = 5;

      const fetchData = async (page: number, sortState: SortingState) => {
        setLoading(true);
        setError(null);
        
        try {
          const sortBy = sortState[0]?.id;
          const sortDesc = sortState[0]?.desc;
          const response = await mockFetchProducts(page, pageSize, sortBy, sortDesc);
          setData(response.data);
          setTotalPages(response.totalPages);
          setCurrentPage(response.currentPage);
        } catch (err) {
          setError('Failed to load products');
        } finally {
          setLoading(false);
        }
      };

      useEffect(() => {
        fetchData(currentPage, sorting);
      }, [currentPage, sorting]);

      const handlePageChange = (page: number) => {
        setCurrentPage(page);
      };

      const handleSortChange = (newSorting: SortingState) => {
        setSorting(newSorting);
        setCurrentPage(1);
      };

      const handleRefresh = () => {
        fetchData(currentPage, sorting);
      };

      if (error) {
        return (
          <div>
            <p>{error}</p>
            <button onClick={handleRefresh}>Retry</button>
          </div>
        );
      }

      return (
        <div>
          <div className="table-header">
            <h2>Product Management</h2>
            <button onClick={handleRefresh} disabled={loading}>
              Refresh
            </button>
          </div>
          <DataTable
            columns={productColumns}
            data={data}
            loading={loading}
            onSortChange={handleSortChange}
            onPageChange={handlePageChange}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
          />
          <div className="pagination-controls">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1 || loading}
            >
              Previous
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages || loading}
            >
              Next
            </button>
          </div>
        </div>
      );
    };

    it('should handle complete product management workflow', async () => {
      render(<ProductManagementTable />);
      
      // Initial load
      await waitFor(() => {
        expect(screen.getByText('Product Management')).toBeInTheDocument();
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Sort by price - wait for data to be ready first
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      const priceHeader = screen.getByText('Price').closest('th');
      await userEvent.click(priceHeader!);
      
      // Wait for sorted data - first click produces descending (most expensive first)
      await waitFor(() => {
        const priceHeaderAfterClick = screen.getByText('Price').closest('th');
        expect(priceHeaderAfterClick).toHaveAttribute('aria-sort', 'descending');
      }, { timeout: 2000 });
      
      // Verify data is sorted by price descending (most expensive first)
      await waitFor(() => {
        const rows = screen.getAllByRole('row');
        // First data row should have most expensive item (Laptop $999.99)
        expect(rows[1]).toHaveTextContent('Laptop');
      });
      
      // Navigate pages - wait for loading to complete
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      const nextButton = screen.getByText('Next');
      await userEvent.click(nextButton);
      
      await waitFor(() => {
        expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
      }, { timeout: 2000 });
      
      // Refresh data - wait for page to load first
      await waitFor(() => {
        expect(screen.queryAllByLabelText('Loading').length).toBe(0);
      });
      
      const refreshButton = screen.getByText('Refresh');
      await userEvent.click(refreshButton);
      
      // Should show loading and then data again
      await waitFor(() => {
        const loadingElements = screen.queryAllByLabelText('Loading');
        expect(loadingElements.length).toBeGreaterThan(0);
      });
      
      await waitFor(() => {
        // After refresh on page 2 with price sort descending, should show cheaper items
        const rows = screen.getAllByRole('row');
        // Page 2 should have cheaper items (Lamp $49.99, Mouse $29.99, etc.)
        expect(rows[1]).toHaveTextContent('Lamp'); // $49.99
      }, { timeout: 3000 });
    });

    it('should maintain sort state during refresh', async () => {
      render(<ProductManagementTable />);
      
      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      // Sort by name
      const nameHeader = screen.getByText('Product Name').closest('th');
      await userEvent.click(nameHeader!);
      
      await waitFor(() => {
        expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
      });
      
      // Refresh
      const refreshButton = screen.getByText('Refresh');
      await userEvent.click(refreshButton);
      
      // Sort state should be maintained
      await waitFor(() => {
        expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
      }, { timeout: 2000 });
    });
  });

  describe('Accessibility with Server-Side Operations', () => {
    const AccessibleServerTable = () => {
      const [data, setData] = useState<Product[]>([]);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        const fetchData = async () => {
          const response = await mockFetchProducts(1, 5);
          setData(response.data);
          setLoading(false);
        };
        fetchData();
      }, []);

      return (
        <DataTable
          columns={productColumns}
          data={data}
          loading={loading}
          onSortChange={() => {}}
        />
      );
    };

    it('should maintain ARIA attributes during loading states', async () => {
      render(<AccessibleServerTable />);
      
      // During loading, should have aria-busy
      const loadingElements = screen.getAllByLabelText('Loading');
      expect(loadingElements.length).toBeGreaterThan(0);
      
      // After loading, should have proper table ARIA attributes
      await waitFor(() => {
        const table = screen.getByRole('table');
        expect(table).toBeInTheDocument();
        expect(table).toHaveAttribute('aria-label', 'Data table');
      });
    });

    it('should announce sort changes to screen readers', async () => {
      render(<AccessibleServerTable />);
      
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      const nameHeader = screen.getByText('Product Name').closest('th');
      
      // Click to sort
      await userEvent.click(nameHeader!);
      
      // aria-sort should update
      await waitFor(() => {
        expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
      });
    });

    it('should maintain keyboard navigation during server operations', async () => {
      render(<AccessibleServerTable />);
      
      await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
      });
      
      const nameHeader = screen.getByText('Product Name').closest('th');
      
      // Should be keyboard accessible
      expect(nameHeader).toHaveAttribute('tabIndex', '0');
      
      // Press Enter to sort
      fireEvent.keyDown(nameHeader!, { key: 'Enter' });
      
      // Should trigger sort
      await waitFor(() => {
        expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
      });
    });
  });
});
