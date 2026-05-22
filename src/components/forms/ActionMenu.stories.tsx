import type { Meta, StoryObj } from '@storybook/react';
import { ActionMenu } from './ActionMenu';

const PencilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z" />
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
    <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41z" clipRule="evenodd" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" />
  </svg>
);

const meta: Meta<typeof ActionMenu> = {
  title: 'Forms/ActionMenu',
  component: ActionMenu,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: { actions: { control: false } },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    actions: [
      { label: 'View', icon: <EyeIcon />, onClick: () => alert('View') },
      { label: 'Edit', icon: <PencilIcon />, onClick: () => alert('Edit') },
      { label: 'Delete', icon: <TrashIcon />, variant: 'danger', onClick: () => alert('Delete') },
    ],
  },
};

export const WithDisabledAction: Story = {
  args: {
    actions: [
      { label: 'View', icon: <EyeIcon />, onClick: () => alert('View') },
      { label: 'Edit', icon: <PencilIcon />, onClick: () => alert('Edit'), disabled: true },
      { label: 'Delete', icon: <TrashIcon />, variant: 'danger', onClick: () => alert('Delete') },
    ],
  },
};

export const NoIcons: Story = {
  args: {
    actions: [
      { label: 'Approve', onClick: () => {} },
      { label: 'Reject', onClick: () => {} },
      { label: 'Archive', variant: 'danger', onClick: () => {} },
    ],
  },
};

export const InTableRow: Story = {
  render: () => (
    <table className="border-collapse w-full max-w-lg">
      <tbody>
        {['Seller A', 'Seller B', 'Seller C'].map((name) => (
          <tr key={name} className="border-b border-gray-200">
            <td className="py-3 px-4 text-sm text-gray-700">{name}</td>
            <td className="py-3 px-4 text-right">
              <ActionMenu
                actions={[
                  { label: 'View', onClick: () => {} },
                  { label: 'Suspend', variant: 'danger', onClick: () => {} },
                ]}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
  parameters: { controls: { disable: true } },
};
