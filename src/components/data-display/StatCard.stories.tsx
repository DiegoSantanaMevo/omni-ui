import type { Meta, StoryObj } from '@storybook/react';
import { StatCard } from './StatCard';

const ShoppingCartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4m1.6 8L5 3M7 13l-1.35 2.7A1 1 0 006.54 17H17M7 13h10M17 17a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
  </svg>
);

const meta: Meta<typeof StatCard> = {
  title: 'Data Display/StatCard',
  component: StatCard,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'success', 'warning', 'error', 'info'] },
    trend: { control: 'select', options: [undefined, 'up', 'down', 'neutral'] },
    icon: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Total Revenue',
    value: 'R$ 48.295',
  },
};

export const WithTrendUp: Story = {
  args: {
    title: 'Total Sales',
    value: '1.248',
    variant: 'success',
    trend: 'up',
    trendLabel: '+12% this month',
    icon: <ShoppingCartIcon />,
  },
};

export const WithTrendDown: Story = {
  args: {
    title: 'Cancelled Orders',
    value: '34',
    variant: 'error',
    trend: 'down',
    trendLabel: '-5% vs last month',
    icon: <AlertIcon />,
  },
};

export const WithTrendNeutral: Story = {
  args: {
    title: 'Active Sellers',
    value: '320',
    variant: 'info',
    trend: 'neutral',
    trendLabel: 'No change',
    icon: <UsersIcon />,
  },
};

export const Warning: Story = {
  args: {
    title: 'Pending Reviews',
    value: '87',
    variant: 'warning',
    trend: 'up',
    trendLabel: '+23 new this week',
    icon: <AlertIcon />,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 max-w-2xl">
      <StatCard title="Default" value="100" />
      <StatCard title="Success" value="200" variant="success" trend="up" trendLabel="+10%" />
      <StatCard title="Warning" value="50" variant="warning" trend="neutral" trendLabel="Stable" />
      <StatCard title="Error" value="5" variant="error" trend="down" trendLabel="-2 today" />
      <StatCard title="Info" value="1.5k" variant="info" />
    </div>
  ),
  parameters: { controls: { disable: true } },
};
