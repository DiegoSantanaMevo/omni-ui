import type { Meta, StoryObj } from '@storybook/react';
import { ErrorPanel } from './ErrorPanel';

const meta: Meta<typeof ErrorPanel> = {
  title: 'Feedback/ErrorPanel',
  component: ErrorPanel,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    kind: {
      control: 'select',
      options: ['not-found', 'forbidden', 'server-error', 'network-error'],
    },
    action: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const NotFound: Story = {
  args: { kind: 'not-found' },
};

export const Forbidden: Story = {
  args: { kind: 'forbidden' },
};

export const ServerError: Story = {
  args: {
    kind: 'server-error',
    action: { label: 'Try again', onClick: () => window.location.reload() },
  },
};

export const NetworkError: Story = {
  args: {
    kind: 'network-error',
    action: { label: 'Retry', onClick: () => {} },
  },
};

export const CustomMessages: Story = {
  args: {
    kind: 'not-found',
    title: 'Product Not Found',
    message: 'The SKU you are looking for does not exist in the catalog.',
    action: { label: 'Back to catalog', onClick: () => {} },
  },
};

export const AllKinds: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-6 max-w-3xl">
      {(['not-found', 'forbidden', 'server-error', 'network-error'] as const).map((kind) => (
        <div key={kind} className="border border-gray-200 rounded-xl">
          <ErrorPanel kind={kind} />
        </div>
      ))}
    </div>
  ),
  parameters: { controls: { disable: true } },
};
