import type { Meta, StoryObj } from '@storybook/react';
import { Timeline } from './Timeline';

const meta: Meta<typeof Timeline> = {
  title: 'Data Display/Timeline',
  component: Timeline,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: { items: { control: false } },
};

export default meta;
type Story = StoryObj<typeof meta>;

const baseItems = [
  {
    id: '1',
    timestamp: '2024-03-10T08:30:00',
    title: 'SKU Submitted',
    description: 'Seller submitted new SKU for review.',
    variant: 'info' as const,
  },
  {
    id: '2',
    timestamp: '2024-03-10T09:00:00',
    title: 'Under Review',
    description: 'Admin started reviewing the submission.',
    variant: 'warning' as const,
  },
  {
    id: '3',
    timestamp: '2024-03-10T10:15:00',
    title: 'Approved',
    description: 'SKU approved and added to catalog.',
    variant: 'success' as const,
  },
];

export const Default: Story = {
  args: { items: baseItems },
};

export const WithRejection: Story = {
  args: {
    items: [
      ...baseItems.slice(0, 2),
      {
        id: '3',
        timestamp: '2024-03-10T10:15:00',
        title: 'Rejected',
        description: 'Insufficient product information provided.',
        variant: 'error' as const,
      },
      {
        id: '4',
        timestamp: '2024-03-11T14:00:00',
        title: 'Resubmitted',
        description: 'Seller resubmitted with updated details.',
        variant: 'info' as const,
      },
    ],
  },
};

export const SingleItem: Story = {
  args: {
    items: [
      {
        id: '1',
        timestamp: new Date().toISOString(),
        title: 'Created',
        variant: 'neutral' as const,
      },
    ],
  },
};

export const WithoutDescriptions: Story = {
  args: {
    items: baseItems.map(({ description: _d, ...item }) => item),
  },
};
