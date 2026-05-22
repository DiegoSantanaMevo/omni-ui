import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { FilterTabs } from './FilterTabs';

const meta: Meta<typeof FilterTabs> = {
  title: 'Navigation/FilterTabs',
  component: FilterTabs,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'FilterTabs component for displaying pill-style filter tabs with count badges. Supports keyboard navigation with arrow keys and ARIA attributes for accessibility.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    tabs: {
      description: 'Array of tab items to display',
    },
    activeTab: {
      control: 'text',
      description: 'Currently active tab value',
    },
    onTabChange: {
      description: 'Callback invoked when a tab is selected',
    },
  },
};

export default meta;
type Story = StoryObj<typeof FilterTabs>;

/**
 * Default FilterTabs with basic configuration
 */
export const Default: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <FilterTabs
        tabs={[
          { label: 'All', value: 'all', count: 42 },
          { label: 'Active', value: 'active', count: 28 },
          { label: 'Pending', value: 'pending', count: 14 },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

/**
 * FilterTabs without count badges
 */
export const WithoutCounts: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <FilterTabs
        tabs={[
          { label: 'All', value: 'all' },
          { label: 'Active', value: 'active' },
          { label: 'Completed', value: 'completed' },
          { label: 'Archived', value: 'archived' },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

/**
 * FilterTabs with many tabs to demonstrate wrapping behavior
 */
export const ManyTabs: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <div className="max-w-2xl">
        <FilterTabs
          tabs={[
            { label: 'All Items', value: 'all', count: 156 },
            { label: 'Active', value: 'active', count: 89 },
            { label: 'Pending Review', value: 'pending', count: 23 },
            { label: 'In Progress', value: 'in-progress', count: 34 },
            { label: 'Completed', value: 'completed', count: 67 },
            { label: 'Archived', value: 'archived', count: 12 },
            { label: 'Cancelled', value: 'cancelled', count: 8 },
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>
    );
  },
};

/**
 * FilterTabs with mixed counts (some tabs with counts, some without)
 */
export const MixedCounts: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <FilterTabs
        tabs={[
          { label: 'All', value: 'all', count: 42 },
          { label: 'Active', value: 'active', count: 28 },
          { label: 'Pending', value: 'pending' },
          { label: 'Completed', value: 'completed', count: 14 },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

/**
 * FilterTabs with zero counts
 */
export const WithZeroCounts: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <FilterTabs
        tabs={[
          { label: 'All', value: 'all', count: 15 },
          { label: 'Active', value: 'active', count: 15 },
          { label: 'Pending', value: 'pending', count: 0 },
          { label: 'Failed', value: 'failed', count: 0 },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

/**
 * FilterTabs with large count numbers
 */
export const LargeCounts: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <FilterTabs
        tabs={[
          { label: 'All', value: 'all', count: 9999 },
          { label: 'Active', value: 'active', count: 1234 },
          { label: 'Pending', value: 'pending', count: 567 },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

/**
 * Real-world example: Order status filters
 */
export const OrderStatusFilters: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <div className="space-y-4">
        <FilterTabs
          tabs={[
            { label: 'All Orders', value: 'all', count: 156 },
            { label: 'Pending', value: 'pending', count: 23 },
            { label: 'Processing', value: 'processing', count: 45 },
            { label: 'Shipped', value: 'shipped', count: 67 },
            { label: 'Delivered', value: 'delivered', count: 18 },
            { label: 'Cancelled', value: 'cancelled', count: 3 },
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        {/* Mock content area */}
        <div className="mt-6 p-6 border rounded-lg bg-gray-50">
          <p className="text-sm text-gray-600">
            Showing orders with status: <strong>{activeTab}</strong>
          </p>
        </div>
      </div>
    );
  },
};

/**
 * Real-world example: User management filters
 */
export const UserManagementFilters: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Users</h2>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600">
            Add User
          </button>
        </div>
        
        <FilterTabs
          tabs={[
            { label: 'All Users', value: 'all', count: 342 },
            { label: 'Active', value: 'active', count: 298 },
            { label: 'Pending Verification', value: 'pending', count: 32 },
            { label: 'Suspended', value: 'suspended', count: 12 },
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        {/* Mock user list */}
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 border rounded-lg bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">User {i}</h3>
                  <p className="text-sm text-gray-600">user{i}@example.com</p>
                </div>
                <span className="text-sm text-gray-500">Status: {activeTab}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
};

/**
 * Real-world example: Task management filters
 */
export const TaskManagementFilters: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('todo');
    
    return (
      <div className="space-y-4 max-w-3xl">
        <h2 className="text-2xl font-bold">My Tasks</h2>
        
        <FilterTabs
          tabs={[
            { label: 'To Do', value: 'todo', count: 12 },
            { label: 'In Progress', value: 'in-progress', count: 5 },
            { label: 'Review', value: 'review', count: 3 },
            { label: 'Done', value: 'done', count: 47 },
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        {/* Mock task list */}
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 border rounded-lg bg-white hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <input type="checkbox" className="mt-1" />
                <div className="flex-1">
                  <h3 className="font-medium">Task {i}: Implement feature</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Description of the task goes here...
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500">Due: Today</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">Priority: High</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
};

/**
 * Responsive behavior on mobile devices
 */
export const ResponsiveMobile: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <div className="max-w-sm">
        <FilterTabs
          tabs={[
            { label: 'All', value: 'all', count: 42 },
            { label: 'Active', value: 'active', count: 28 },
            { label: 'Pending', value: 'pending', count: 14 },
            { label: 'Completed', value: 'completed', count: 8 },
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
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
 * Keyboard navigation demonstration
 */
export const KeyboardNavigation: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState('all');
    
    return (
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">Keyboard Navigation</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• <kbd className="px-2 py-1 bg-white rounded border">←</kbd> / <kbd className="px-2 py-1 bg-white rounded border">→</kbd> - Navigate between tabs</li>
            <li>• <kbd className="px-2 py-1 bg-white rounded border">Home</kbd> - Jump to first tab</li>
            <li>• <kbd className="px-2 py-1 bg-white rounded border">End</kbd> - Jump to last tab</li>
            <li>• <kbd className="px-2 py-1 bg-white rounded border">Tab</kbd> - Move focus to next element</li>
          </ul>
        </div>
        
        <FilterTabs
          tabs={[
            { label: 'All', value: 'all', count: 42 },
            { label: 'Active', value: 'active', count: 28 },
            { label: 'Pending', value: 'pending', count: 14 },
            { label: 'Completed', value: 'completed', count: 8 },
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        <p className="text-sm text-gray-600">
          Current active tab: <strong>{activeTab}</strong>
        </p>
      </div>
    );
  },
};
