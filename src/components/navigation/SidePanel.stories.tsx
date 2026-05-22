import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { SidePanel } from './SidePanel';

const meta: Meta<typeof SidePanel> = {
  title: 'Navigation/SidePanel',
  component: SidePanel,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SidePanel>;

// Wrapper component to handle panel state
const SidePanelWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="p-8">
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
      >
        Open Side Panel
      </button>
      
      <SidePanel
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
};

/**
 * Default side panel with basic content
 */
export const Default: Story = {
  render: (args) => <SidePanelWrapper {...args} />,
  args: {
    title: 'Panel Title',
    children: (
      <div>
        <p className="text-gray-700 mb-4">
          This is a side panel that slides in from the right. You can put any content here.
        </p>
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Save
          </button>
        </div>
      </div>
    ),
  },
};

/**
 * Side panel with form content
 */
export const WithForm: Story = {
  render: (args) => <SidePanelWrapper {...args} />,
  args: {
    title: 'Edit User Profile',
    children: (
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="John Doe"
            defaultValue="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="john@example.com"
            defaultValue="john@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="+1 (555) 000-0000"
            defaultValue="+1 (555) 123-4567"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Role
          </label>
          <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option>Admin</option>
            <option>User</option>
            <option>Guest</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bio
          </label>
          <textarea
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Tell us about yourself..."
            defaultValue="Software developer with 5 years of experience."
          />
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <button
            type="button"
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            Save Changes
          </button>
        </div>
      </form>
    ),
  },
};

/**
 * Side panel with long scrollable content
 */
export const WithScrollableContent: Story = {
  render: (args) => <SidePanelWrapper {...args} />,
  args: {
    title: 'Activity Log',
    children: (
      <div className="space-y-4">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="border-b border-gray-200 pb-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                <span className="text-primary-600 text-sm font-medium">
                  {String.fromCharCode(65 + (i % 26))}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  Activity {i + 1}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  This is a description of activity {i + 1}. It contains some details about what happened.
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(Date.now() - i * 3600000).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
};

/**
 * Side panel with user details
 */
export const UserDetails: Story = {
  render: (args) => <SidePanelWrapper {...args} />,
  args: {
    title: 'User Details',
    children: (
      <div className="space-y-6">
        {/* Profile Section */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary-500 flex items-center justify-center text-white text-2xl font-bold">
            JD
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">John Doe</h3>
            <p className="text-sm text-gray-600">john.doe@example.com</p>
          </div>
        </div>

        {/* Info Section */}
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase">Role</label>
            <p className="text-sm text-gray-900 mt-1">Administrator</p>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase">Department</label>
            <p className="text-sm text-gray-900 mt-1">Engineering</p>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase">Location</label>
            <p className="text-sm text-gray-900 mt-1">San Francisco, CA</p>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase">Joined</label>
            <p className="text-sm text-gray-900 mt-1">January 15, 2023</p>
          </div>
        </div>

        {/* Status Section */}
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase">Status</label>
          <div className="mt-2 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              <span className="w-2 h-2 rounded-full bg-green-600"></span>
              Active
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Send Message
          </button>
          <button className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Edit Profile
          </button>
        </div>
      </div>
    ),
  },
};

/**
 * Side panel with filters
 */
export const WithFilters: Story = {
  render: (args) => <SidePanelWrapper {...args} />,
  args: {
    title: 'Filter Options',
    children: (
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <div className="space-y-2">
            {['Active', 'Pending', 'Inactive', 'Archived'].map((status) => (
              <label key={status} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                  defaultChecked={status === 'Active'}
                />
                <span className="text-sm text-gray-700">{status}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date Range
          </label>
          <div className="space-y-2">
            <input
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option>All Categories</option>
            <option>Technology</option>
            <option>Business</option>
            <option>Design</option>
            <option>Marketing</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <span className="text-gray-500">-</span>
            <input
              type="number"
              placeholder="Max"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Reset
          </button>
          <button className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Apply Filters
          </button>
        </div>
      </div>
    ),
  },
};

/**
 * Side panel with notifications
 */
export const WithNotifications: Story = {
  render: (args) => <SidePanelWrapper {...args} />,
  args: {
    title: 'Notifications',
    children: (
      <div className="space-y-3">
        {[
          { type: 'success', title: 'Payment received', time: '2 minutes ago', unread: true },
          { type: 'info', title: 'New comment on your post', time: '1 hour ago', unread: true },
          { type: 'warning', title: 'Subscription expiring soon', time: '3 hours ago', unread: false },
          { type: 'error', title: 'Failed to sync data', time: '5 hours ago', unread: false },
          { type: 'info', title: 'New follower', time: '1 day ago', unread: false },
        ].map((notification, i) => (
          <div
            key={i}
            className={`p-4 rounded-lg border ${
              notification.unread ? 'bg-primary-50 border-primary-200' : 'bg-white border-gray-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  notification.type === 'success'
                    ? 'bg-green-500'
                    : notification.type === 'error'
                    ? 'bg-red-500'
                    : notification.type === 'warning'
                    ? 'bg-yellow-500'
                    : 'bg-blue-500'
                }`}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
};

/**
 * Side panel with settings
 */
export const WithSettings: Story = {
  render: (args) => <SidePanelWrapper {...args} />,
  args: {
    title: 'Settings',
    children: (
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Notifications</h3>
          <div className="space-y-3">
            {['Email notifications', 'Push notifications', 'SMS notifications'].map((setting) => (
              <label key={setting} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{setting}</span>
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                  defaultChecked
                />
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Privacy</h3>
          <div className="space-y-3">
            {['Profile visibility', 'Show online status', 'Allow messages'].map((setting) => (
              <label key={setting} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{setting}</span>
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                  defaultChecked={setting !== 'Show online status'}
                />
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Appearance</h3>
          <div className="space-y-2">
            {['Light', 'Dark', 'System'].map((theme) => (
              <label key={theme} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="theme"
                  className="w-4 h-4 text-primary-500 border-gray-300 focus:ring-primary-500"
                  defaultChecked={theme === 'Light'}
                />
                <span className="text-sm text-gray-700">{theme}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Save Settings
          </button>
        </div>
      </div>
    ),
  },
};
