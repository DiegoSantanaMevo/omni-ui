import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from './EmptyState';

const InboxIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 00-2.15-1.588H6.911a2.25 2.25 0 00-2.15 1.588L2.35 13.177a2.25 2.25 0 00-.1.661z"
    />
  </svg>
);

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
    />
  </svg>
);

const meta: Meta<typeof EmptyState> = {
  title: 'Data Display/EmptyState',
  component: EmptyState,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    action: { control: false },
    icon: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'No data found',
    description: 'There are no items to display at the moment.',
  },
};

export const WithIcon: Story = {
  args: {
    title: 'No suggestions found',
    description: 'There are no pending suggestions to review.',
    icon: <InboxIcon />,
  },
};

export const WithAction: Story = {
  args: {
    title: 'No products yet',
    description: 'Get started by adding your first product to the catalog.',
    icon: <InboxIcon />,
    action: { label: 'Add Product', onClick: () => alert('Add Product clicked') },
  },
};

export const SearchEmpty: Story = {
  args: {
    title: 'No results found',
    description: 'Try adjusting your search terms or filters.',
    icon: <SearchIcon />,
    action: { label: 'Clear filters', onClick: () => {} },
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Nothing here',
  },
};
