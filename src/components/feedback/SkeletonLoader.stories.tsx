import type { Meta, StoryObj } from '@storybook/react';
import { SkeletonLoader, SkeletonBlock } from './SkeletonLoader';

const meta: Meta<typeof SkeletonLoader> = {
  title: 'Feedback/SkeletonLoader',
  component: SkeletonLoader,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['table', 'card', 'detail'],
    },
    rows: { control: { type: 'number', min: 1, max: 10 } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Table: Story = {
  args: { variant: 'table', rows: 3 },
};

export const TableWithMoreRows: Story = {
  name: 'Table (5 rows)',
  args: { variant: 'table', rows: 5 },
};

export const Card: Story = {
  args: { variant: 'card' },
};

export const Detail: Story = {
  args: { variant: 'detail', rows: 4 },
};

export const CustomBlock: Story = {
  render: () => (
    <div className="space-y-3">
      <SkeletonBlock className="h-8 w-64" />
      <SkeletonBlock className="h-4 w-full" />
      <SkeletonBlock className="h-4 w-3/4" />
    </div>
  ),
  parameters: { controls: { disable: true } },
};
