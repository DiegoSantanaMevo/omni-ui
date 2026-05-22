import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './DataTable';
import { type ColumnDef } from '@tanstack/react-table';
import { useState } from 'react';

// Sample data type
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
}

// Sample data
const sampleUsers: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'active' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', status: 'inactive' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', role: 'Manager', status: 'active' },
  { id: 5, name: 'Ethan Hunt', email: 'ethan@example.com', role: 'User', status: 'active' },
  { id: 6, name: 'Fiona Apple', email: 'fiona@example.com', role: 'Admin', status: 'inactive' },
  { id: 7, name: 'George Martin', email: 'george@example.com', role: 'User', status: 'active' },
  { id: 8, name: 'Hannah Montana', email: 'hannah@example.com', role: 'Manager', status: 'active' },
];

// Column definitions
const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    enableSorting: true,
  },
  {
    accessorKey: 'email',
    header: 'Email',
    enableSorting: true,
  },
  {
    accessorKey: 'role',
    header: 'Role',
    enableSorting: true,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: true,
    cell: ({ getValue }) => {
      const status = getValue() as string;
      return (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            status === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {status}
        </span>
      );
    },
  },
];

const meta: Meta<typeof DataTable> = {
  title: 'Data Display/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DataTable>;

/**
 * Basic table with sortable columns
 */
export const Default: Story = {
  args: {
    columns,
    data: sampleUsers,
  },
};

/**
 * Table in loading state showing skeleton loader
 */
export const Loading: Story = {
  args: {
    columns,
    data: [],
    loading: true,
  },
};

/**
 * Empty table with no data
 */
export const Empty: Story = {
  args: {
    columns,
    data: [],
  },
};

/**
 * Table with sortable columns and sort change callback
 */
export const WithSorting: Story = {
  render: () => {
    const [sortState, setSortState] = useState<any[]>([]);
    
    return (
      <div>
        <div className="mb-4 p-4 bg-gray-100 rounded">
          <p className="text-sm font-medium">Current Sort State:</p>
          <pre className="text-xs mt-2">
            {JSON.stringify(sortState, null, 2) || 'No sorting applied'}
          </pre>
        </div>
        <DataTable
          columns={columns}
          data={sampleUsers}
          onSortChange={setSortState}
        />
      </div>
    );
  },
};

/**
 * Table with server-side pagination
 */
export const WithPagination: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 3;
    const totalPages = Math.ceil(sampleUsers.length / pageSize);
    
    // Simulate server-side pagination
    const paginatedData = sampleUsers.slice(
      (currentPage - 1) * pageSize,
      currentPage * pageSize
    );
    
    return (
      <div>
        <DataTable
          columns={columns}
          data={paginatedData}
          pageSize={pageSize}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
        
        {/* Simple pagination controls */}
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <span className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </span>
          
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    );
  },
};

/**
 * Table with row click handler
 */
export const WithRowClick: Story = {
  render: () => {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    
    return (
      <div>
        {selectedUser && (
          <div className="mb-4 p-4 bg-primary-50 border border-primary-200 rounded">
            <p className="text-sm font-medium text-primary-900">Selected User:</p>
            <p className="text-sm text-primary-700 mt-1">
              {selectedUser.name} ({selectedUser.email})
            </p>
          </div>
        )}
        
        <DataTable
          columns={columns}
          data={sampleUsers}
          onRowClick={(row) => setSelectedUser(row.original)}
        />
      </div>
    );
  },
};

/**
 * Table with custom cell rendering
 */
export const WithCustomCells: Story = {
  args: {
    columns: [
      {
        accessorKey: 'name',
        header: 'Name',
        enableSorting: true,
        cell: ({ getValue }) => (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium text-sm">
              {(getValue() as string).charAt(0)}
            </div>
            <span className="font-medium">{getValue() as string}</span>
          </div>
        ),
      },
      {
        accessorKey: 'email',
        header: 'Email',
        cell: ({ getValue }) => (
          <a
            href={`mailto:${getValue()}`}
            className="text-primary-600 hover:text-primary-700 hover:underline"
          >
            {getValue() as string}
          </a>
        ),
      },
      {
        accessorKey: 'role',
        header: 'Role',
        enableSorting: true,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        enableSorting: true,
        cell: ({ getValue }) => {
          const status = getValue() as string;
          return (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                status === 'active'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  status === 'active' ? 'bg-green-500' : 'bg-gray-500'
                }`}
              />
              {status}
            </span>
          );
        },
      },
    ],
    data: sampleUsers,
  },
};

/**
 * Responsive table demonstrating horizontal scroll on narrow viewports
 */
export const Responsive: Story = {
  args: {
    columns: [
      ...columns,
      {
        accessorKey: 'id',
        header: 'ID',
        enableSorting: true,
      },
      {
        header: 'Actions',
        cell: () => (
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            Edit
          </button>
        ),
      },
    ],
    data: sampleUsers,
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};
