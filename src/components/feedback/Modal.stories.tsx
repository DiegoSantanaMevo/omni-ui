import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal } from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'Feedback/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    isOpen: {
      control: 'boolean',
    },
    closeOnBackdropClick: {
      control: 'boolean',
    },
    closeOnEscape: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

// Wrapper component to handle modal state
const ModalWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
      >
        Open Modal
      </button>
      
      <Modal
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
};

/**
 * Default modal with medium size
 */
export const Default: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Modal Title',
    children: (
      <div>
        <p className="text-gray-700 mb-4">
          This is a modal dialog. You can put any content here.
        </p>
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Confirm
          </button>
        </div>
      </div>
    ),
    size: 'md',
    closeOnBackdropClick: true,
    closeOnEscape: true,
  },
};

/**
 * Small modal size
 */
export const SmallSize: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Small Modal',
    children: (
      <div>
        <p className="text-gray-700 mb-4">
          This is a small modal dialog.
        </p>
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            OK
          </button>
        </div>
      </div>
    ),
    size: 'sm',
  },
};

/**
 * Large modal size
 */
export const LargeSize: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Large Modal',
    children: (
      <div>
        <p className="text-gray-700 mb-4">
          This is a large modal dialog with more content space.
        </p>
        <div className="space-y-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Enter your email"
            />
          </div>
        </div>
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
    size: 'lg',
  },
};

/**
 * Extra large modal size
 */
export const ExtraLargeSize: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Extra Large Modal',
    children: (
      <div>
        <p className="text-gray-700 mb-4">
          This is an extra large modal dialog with even more content space.
        </p>
        <div className="space-y-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Submit
          </button>
        </div>
      </div>
    ),
    size: 'xl',
  },
};

/**
 * Modal with form content
 */
export const WithForm: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Create New User',
    children: (
      <form>
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="john@example.com"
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
        </div>
        <div className="flex justify-end gap-2">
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
            Create User
          </button>
        </div>
      </form>
    ),
    size: 'md',
  },
};

/**
 * Modal with long scrollable content
 */
export const WithScrollableContent: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Terms and Conditions',
    children: (
      <div>
        <div className="max-h-96 overflow-y-auto mb-4 pr-2">
          <p className="text-gray-700 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-gray-700 mb-4">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="text-gray-700 mb-4">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
          <p className="text-gray-700 mb-4">
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p className="text-gray-700 mb-4">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
          </p>
          <p className="text-gray-700 mb-4">
            Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
          <p className="text-gray-700 mb-4">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
          </p>
        </div>
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Decline
          </button>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Accept
          </button>
        </div>
      </div>
    ),
    size: 'lg',
  },
};

/**
 * Modal that doesn't close on backdrop click
 */
export const NoBackdropClose: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Important Action',
    children: (
      <div>
        <p className="text-gray-700 mb-4">
          This modal requires explicit confirmation. Clicking outside won't close it.
        </p>
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
            Delete
          </button>
        </div>
      </div>
    ),
    closeOnBackdropClick: false,
  },
};

/**
 * Modal that doesn't close on Escape key
 */
export const NoEscapeClose: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Confirmation Required',
    children: (
      <div>
        <p className="text-gray-700 mb-4">
          This modal requires explicit confirmation. Pressing Escape won't close it.
        </p>
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            No
          </button>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Yes
          </button>
        </div>
      </div>
    ),
    closeOnEscape: false,
  },
};

/**
 * All modal sizes comparison
 */
export const AllSizes: Story = {
  render: () => {
    const [openModal, setOpenModal] = useState<string | null>(null);
    
    return (
      <div className="flex flex-col gap-4">
        <button
          onClick={() => setOpenModal('sm')}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          Open Small Modal
        </button>
        <button
          onClick={() => setOpenModal('md')}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          Open Medium Modal
        </button>
        <button
          onClick={() => setOpenModal('lg')}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          Open Large Modal
        </button>
        <button
          onClick={() => setOpenModal('xl')}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          Open Extra Large Modal
        </button>
        
        <Modal
          isOpen={openModal === 'sm'}
          onClose={() => setOpenModal(null)}
          title="Small Modal"
          size="sm"
        >
          <p className="text-gray-700">This is a small modal.</p>
        </Modal>
        
        <Modal
          isOpen={openModal === 'md'}
          onClose={() => setOpenModal(null)}
          title="Medium Modal"
          size="md"
        >
          <p className="text-gray-700">This is a medium modal.</p>
        </Modal>
        
        <Modal
          isOpen={openModal === 'lg'}
          onClose={() => setOpenModal(null)}
          title="Large Modal"
          size="lg"
        >
          <p className="text-gray-700">This is a large modal.</p>
        </Modal>
        
        <Modal
          isOpen={openModal === 'xl'}
          onClose={() => setOpenModal(null)}
          title="Extra Large Modal"
          size="xl"
        >
          <p className="text-gray-700">This is an extra large modal.</p>
        </Modal>
      </div>
    );
  },
};
