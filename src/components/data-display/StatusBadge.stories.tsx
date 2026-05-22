import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge } from './StatusBadge';

const meta: Meta<typeof StatusBadge> = {
  title: 'Data Display/StatusBadge',
  component: StatusBadge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'StatusBadge component for displaying colored status indicators with animated pulse dots. Supports multiple variants and sizes for different use cases.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'warning', 'info', 'error', 'neutral'],
      description: 'Visual variant determining the color scheme',
    },
    label: {
      control: 'text',
      description: 'Text label displayed in the badge',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the badge',
    },
    showPulseDot: {
      control: 'boolean',
      description: 'Whether to show the animated pulse dot',
    },
  },
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

/**
 * Default StatusBadge with success variant
 */
export const Default: Story = {
  args: {
    variant: 'success',
    label: 'Active',
    size: 'md',
  },
};

/**
 * Success variant - typically used for active, completed, or approved states
 */
export const Success: Story = {
  args: {
    variant: 'success',
    label: 'Active',
  },
};

/**
 * Warning variant - typically used for pending, in-progress, or attention-needed states
 */
export const Warning: Story = {
  args: {
    variant: 'warning',
    label: 'Pending',
  },
};

/**
 * Info variant - typically used for informational or neutral states
 */
export const Info: Story = {
  args: {
    variant: 'info',
    label: 'Processing',
  },
};

/**
 * Error variant - typically used for failed, rejected, or error states
 */
export const Error: Story = {
  args: {
    variant: 'error',
    label: 'Failed',
  },
};

/**
 * Neutral variant - typically used for inactive, draft, or default states
 */
export const Neutral: Story = {
  args: {
    variant: 'neutral',
    label: 'Draft',
  },
};

/**
 * All variants displayed together for comparison
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <StatusBadge variant="success" label="Success" />
      <StatusBadge variant="warning" label="Warning" />
      <StatusBadge variant="info" label="Info" />
      <StatusBadge variant="error" label="Error" />
      <StatusBadge variant="neutral" label="Neutral" />
    </div>
  ),
};

/**
 * Small size badges - compact for dense layouts
 */
export const SmallSize: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <StatusBadge variant="success" label="Active" size="sm" />
      <StatusBadge variant="warning" label="Pending" size="sm" />
      <StatusBadge variant="info" label="Processing" size="sm" />
      <StatusBadge variant="error" label="Failed" size="sm" />
      <StatusBadge variant="neutral" label="Draft" size="sm" />
    </div>
  ),
};

/**
 * Medium size badges - default size for most use cases
 */
export const MediumSize: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <StatusBadge variant="success" label="Active" size="md" />
      <StatusBadge variant="warning" label="Pending" size="md" />
      <StatusBadge variant="info" label="Processing" size="md" />
      <StatusBadge variant="error" label="Failed" size="md" />
      <StatusBadge variant="neutral" label="Draft" size="md" />
    </div>
  ),
};

/**
 * Large size badges - prominent display for important statuses
 */
export const LargeSize: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <StatusBadge variant="success" label="Active" size="lg" />
      <StatusBadge variant="warning" label="Pending" size="lg" />
      <StatusBadge variant="info" label="Processing" size="lg" />
      <StatusBadge variant="error" label="Failed" size="lg" />
      <StatusBadge variant="neutral" label="Draft" size="lg" />
    </div>
  ),
};

/**
 * All sizes displayed together for comparison
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="w-20 text-sm text-gray-600">Small:</span>
        <StatusBadge variant="success" label="Active" size="sm" />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-20 text-sm text-gray-600">Medium:</span>
        <StatusBadge variant="success" label="Active" size="md" />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-20 text-sm text-gray-600">Large:</span>
        <StatusBadge variant="success" label="Active" size="lg" />
      </div>
    </div>
  ),
};

/**
 * StatusBadge without pulse dot animation
 */
export const WithoutPulseDot: Story = {
  args: {
    variant: 'success',
    label: 'Completed',
    showPulseDot: false,
  },
};

/**
 * Real-world example: Order status badges
 */
export const OrderStatuses: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <StatusBadge variant="neutral" label="Draft" size="sm" />
        <span className="text-sm text-gray-600">Order is being prepared</span>
      </div>
      <div className="flex items-center gap-3">
        <StatusBadge variant="info" label="Processing" size="sm" />
        <span className="text-sm text-gray-600">Payment is being processed</span>
      </div>
      <div className="flex items-center gap-3">
        <StatusBadge variant="warning" label="Pending" size="sm" />
        <span className="text-sm text-gray-600">Awaiting confirmation</span>
      </div>
      <div className="flex items-center gap-3">
        <StatusBadge variant="success" label="Completed" size="sm" showPulseDot={false} />
        <span className="text-sm text-gray-600">Order has been delivered</span>
      </div>
      <div className="flex items-center gap-3">
        <StatusBadge variant="error" label="Cancelled" size="sm" showPulseDot={false} />
        <span className="text-sm text-gray-600">Order was cancelled</span>
      </div>
    </div>
  ),
};

/**
 * Real-world example: User account statuses
 */
export const UserStatuses: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="p-4 border rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">John Doe</h3>
            <p className="text-sm text-gray-600">john.doe@example.com</p>
          </div>
          <StatusBadge variant="success" label="Active" />
        </div>
      </div>
      <div className="p-4 border rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Jane Smith</h3>
            <p className="text-sm text-gray-600">jane.smith@example.com</p>
          </div>
          <StatusBadge variant="warning" label="Pending Verification" />
        </div>
      </div>
      <div className="p-4 border rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Bob Johnson</h3>
            <p className="text-sm text-gray-600">bob.johnson@example.com</p>
          </div>
          <StatusBadge variant="error" label="Suspended" showPulseDot={false} />
        </div>
      </div>
    </div>
  ),
};

/**
 * Responsive layout example showing badges in a table-like structure
 */
export const InTable: Story = {
  render: () => (
    <div className="w-full max-w-2xl">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b">
            <th className="text-left p-3 text-sm font-semibold">ID</th>
            <th className="text-left p-3 text-sm font-semibold">Name</th>
            <th className="text-left p-3 text-sm font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="p-3 text-sm">#001</td>
            <td className="p-3 text-sm">Product A</td>
            <td className="p-3">
              <StatusBadge variant="success" label="In Stock" size="sm" />
            </td>
          </tr>
          <tr className="border-b">
            <td className="p-3 text-sm">#002</td>
            <td className="p-3 text-sm">Product B</td>
            <td className="p-3">
              <StatusBadge variant="warning" label="Low Stock" size="sm" />
            </td>
          </tr>
          <tr className="border-b">
            <td className="p-3 text-sm">#003</td>
            <td className="p-3 text-sm">Product C</td>
            <td className="p-3">
              <StatusBadge variant="error" label="Out of Stock" size="sm" showPulseDot={false} />
            </td>
          </tr>
          <tr className="border-b">
            <td className="p-3 text-sm">#004</td>
            <td className="p-3 text-sm">Product D</td>
            <td className="p-3">
              <StatusBadge variant="info" label="Restocking" size="sm" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  ),
};
