import type { Meta, StoryObj } from '@storybook/react';
import { PageContainer } from './PageContainer';

const meta: Meta<typeof PageContainer> = {
  title: 'Navigation/PageContainer',
  component: PageContainer,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    maxWidth: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl', 'full', '1200px', '800px'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const Content = () => (
  <div className="space-y-4">
    <div className="h-12 bg-primary-100 rounded-lg flex items-center px-4 text-primary-700 font-medium">
      Header / Nav
    </div>
    <div className="grid grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-32 bg-gray-100 rounded-lg" />
      ))}
    </div>
    <div className="h-64 bg-gray-100 rounded-lg" />
  </div>
);

export const Default: Story = {
  args: { maxWidth: '1200px', padding: true },
  render: (args) => (
    <div className="bg-gray-50 min-h-screen py-8">
      <PageContainer {...args}>
        <Content />
      </PageContainer>
    </div>
  ),
};

export const NarrowMd: Story = {
  args: { maxWidth: 'md', padding: true },
  render: (args) => (
    <div className="bg-gray-50 min-h-screen py-8">
      <PageContainer {...args}>
        <Content />
      </PageContainer>
    </div>
  ),
};

export const NoPadding: Story = {
  args: { maxWidth: 'xl', padding: false },
  render: (args) => (
    <div className="bg-gray-50 min-h-screen">
      <PageContainer {...args}>
        <Content />
      </PageContainer>
    </div>
  ),
};
