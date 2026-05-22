import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Pagination } from './Pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Navigation/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Pagination component for navigating large datasets with smart ellipses. Supports keyboard navigation with arrow keys, Home, and End keys. Includes ARIA attributes for accessibility.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    currentPage: {
      control: 'number',
      description: 'Current page number (1-indexed)',
    },
    totalPages: {
      control: 'number',
      description: 'Total number of pages',
    },
    onPageChange: {
      description: 'Callback invoked when page changes',
    },
    siblingCount: {
      control: 'number',
      description: 'Number of pages shown around current page',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether pagination controls are disabled',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

/**
 * Default Pagination with basic configuration
 */
export const Default: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={10}
          onPageChange={setCurrentPage}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 10
        </p>
      </div>
    );
  },
};

/**
 * Pagination with few pages (no ellipses)
 */
export const FewPages: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={setCurrentPage}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 5
        </p>
      </div>
    );
  },
};

/**
 * Pagination with many pages (shows ellipses)
 */
export const ManyPages: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={50}
          onPageChange={setCurrentPage}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 50
        </p>
      </div>
    );
  },
};

/**
 * Pagination starting at middle page
 */
export const MiddlePage: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(25);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={50}
          onPageChange={setCurrentPage}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 50
        </p>
      </div>
    );
  },
};

/**
 * Pagination with larger sibling count
 */
export const LargeSiblingCount: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(10);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={20}
          onPageChange={setCurrentPage}
          siblingCount={2}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 20 (siblingCount: 2)
        </p>
      </div>
    );
  },
};

/**
 * Pagination with zero sibling count
 */
export const ZeroSiblingCount: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(10);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={20}
          onPageChange={setCurrentPage}
          siblingCount={0}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 20 (siblingCount: 0)
        </p>
      </div>
    );
  },
};

/**
 * Disabled pagination
 */
export const Disabled: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(5);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={10}
          onPageChange={setCurrentPage}
          disabled
        />
        <p className="text-sm text-gray-600 text-center">
          Pagination is disabled
        </p>
      </div>
    );
  },
};

/**
 * Single page (edge case)
 */
export const SinglePage: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={1}
          onPageChange={setCurrentPage}
        />
        <p className="text-sm text-gray-600 text-center">
          Only one page available
        </p>
      </div>
    );
  },
};

/**
 * Two pages (edge case)
 */
export const TwoPages: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={2}
          onPageChange={setCurrentPage}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 2
        </p>
      </div>
    );
  },
};

/**
 * Very large page count
 */
export const VeryLargePageCount: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={1000}
          onPageChange={setCurrentPage}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 1,000
        </p>
      </div>
    );
  },
};

/**
 * Real-world example: Data table pagination
 */
export const DataTablePagination: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const totalItems = 247;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);
    
    return (
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Users</h2>
          <p className="text-sm text-gray-600">
            Showing {startItem}-{endItem} of {totalItems} users
          </p>
        </div>
        
        {/* Mock data table */}
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {Array.from({ length: itemsPerPage }, (_, i) => {
                const itemNumber = startItem + i;
                if (itemNumber > totalItems) return null;
                
                return (
                  <tr key={i}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      User {itemNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      user{itemNumber}@example.com
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      Active
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    );
  },
};

/**
 * Real-world example: Search results pagination
 */
export const SearchResultsPagination: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const resultsPerPage = 20;
    const totalResults = 487;
    const totalPages = Math.ceil(totalResults / resultsPerPage);
    
    const startResult = (currentPage - 1) * resultsPerPage + 1;
    const endResult = Math.min(currentPage * resultsPerPage, totalResults);
    
    return (
      <div className="space-y-6 max-w-3xl">
        <div>
          <h2 className="text-2xl font-bold mb-2">Search Results</h2>
          <p className="text-sm text-gray-600">
            About {totalResults} results ({startResult}-{endResult})
          </p>
        </div>
        
        {/* Mock search results */}
        <div className="space-y-4">
          {Array.from({ length: 5 }, (_, i) => {
            const resultNumber = startResult + i;
            if (resultNumber > totalResults) return null;
            
            return (
              <div key={i} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-primary-600 mb-1">
                  Result {resultNumber}: Sample Title
                </h3>
                <p className="text-sm text-green-700 mb-2">
                  https://example.com/result-{resultNumber}
                </p>
                <p className="text-sm text-gray-600">
                  This is a sample description for search result {resultNumber}. 
                  It contains relevant information about the search query...
                </p>
              </div>
            );
          })}
        </div>
        
        <div className="flex justify-center pt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            siblingCount={2}
          />
        </div>
      </div>
    );
  },
};

/**
 * Real-world example: Blog posts pagination
 */
export const BlogPostsPagination: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;
    const totalPosts = 42;
    const totalPages = Math.ceil(totalPosts / postsPerPage);
    
    return (
      <div className="space-y-8 max-w-5xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Blog</h1>
          <p className="text-gray-600">Insights and updates from our team</p>
        </div>
        
        {/* Mock blog posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: postsPerPage }, (_, i) => {
            const postNumber = (currentPage - 1) * postsPerPage + i + 1;
            if (postNumber > totalPosts) return null;
            
            return (
              <div key={i} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600" />
                <div className="p-4">
                  <div className="text-xs text-gray-500 mb-2">March {postNumber}, 2024</div>
                  <h3 className="text-lg font-semibold mb-2">
                    Blog Post {postNumber}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    A brief description of this blog post goes here...
                  </p>
                  <button className="text-sm text-primary-600 font-medium hover:text-primary-700">
                    Read more →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="flex justify-center pt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    );
  },
};

/**
 * Keyboard navigation demonstration
 */
export const KeyboardNavigation: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(5);
    
    return (
      <div className="space-y-6">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">Keyboard Navigation</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• <kbd className="px-2 py-1 bg-white rounded border">←</kbd> - Go to previous page</li>
            <li>• <kbd className="px-2 py-1 bg-white rounded border">→</kbd> - Go to next page</li>
            <li>• <kbd className="px-2 py-1 bg-white rounded border">Home</kbd> - Go to first page</li>
            <li>• <kbd className="px-2 py-1 bg-white rounded border">End</kbd> - Go to last page</li>
            <li>• <kbd className="px-2 py-1 bg-white rounded border">Tab</kbd> - Move focus between controls</li>
          </ul>
        </div>
        
        <Pagination
          currentPage={currentPage}
          totalPages={10}
          onPageChange={setCurrentPage}
        />
        
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 10
        </p>
      </div>
    );
  },
};

/**
 * Responsive behavior on mobile devices
 */
export const ResponsiveMobile: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(5);
    
    return (
      <div className="space-y-4">
        <Pagination
          currentPage={currentPage}
          totalPages={20}
          onPageChange={setCurrentPage}
        />
        <p className="text-sm text-gray-600 text-center">
          Current page: <strong>{currentPage}</strong> of 20
        </p>
      </div>
    );
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};

/**
 * Comparison of different sibling counts
 */
export const SiblingCountComparison: Story = {
  render: () => {
    const [currentPage1, setCurrentPage1] = useState(10);
    const [currentPage2, setCurrentPage2] = useState(10);
    const [currentPage3, setCurrentPage3] = useState(10);
    
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-700">siblingCount: 0</h3>
          <Pagination
            currentPage={currentPage1}
            totalPages={20}
            onPageChange={setCurrentPage1}
            siblingCount={0}
          />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-700">siblingCount: 1 (default)</h3>
          <Pagination
            currentPage={currentPage2}
            totalPages={20}
            onPageChange={setCurrentPage2}
            siblingCount={1}
          />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-700">siblingCount: 2</h3>
          <Pagination
            currentPage={currentPage3}
            totalPages={20}
            onPageChange={setCurrentPage3}
            siblingCount={2}
          />
        </div>
      </div>
    );
  },
};
