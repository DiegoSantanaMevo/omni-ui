import type { Meta, StoryObj } from '@storybook/react';
import { http, HttpResponse, delay } from 'msw';
import { UserCard } from './UserCard';

/**
 * UserCard component demonstrates MSW 2 integration for API mocking in Storybook.
 * This story shows how to mock API requests using Mock Service Worker.
 */
const meta = {
  title: 'Test/UserCard',
  component: UserCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof UserCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default story with mocked user data
 */
export const Default: Story = {
  args: {
    userId: 1,
  },
  parameters: {
    msw: {
      handlers: [
        http.get('/api/users/1', () => {
          return HttpResponse.json({
            id: 1,
            name: 'John Doe',
            email: 'john.doe@example.com',
          });
        }),
      ],
    },
  },
};

/**
 * Loading state with delayed response
 */
export const Loading: Story = {
  args: {
    userId: 2,
  },
  parameters: {
    msw: {
      handlers: [
        http.get('/api/users/2', async () => {
          await delay(5000); // 5 second delay to show loading state
          return HttpResponse.json({
            id: 2,
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
          });
        }),
      ],
    },
  },
};

/**
 * Error state when API request fails
 */
export const Error: Story = {
  args: {
    userId: 3,
  },
  parameters: {
    msw: {
      handlers: [
        http.get('/api/users/3', () => {
          return HttpResponse.json(
            { error: 'User not found' },
            { status: 404 }
          );
        }),
      ],
    },
  },
};

/**
 * Different user data
 */
export const DifferentUser: Story = {
  args: {
    userId: 4,
  },
  parameters: {
    msw: {
      handlers: [
        http.get('/api/users/4', () => {
          return HttpResponse.json({
            id: 4,
            name: 'Alice Johnson',
            email: 'alice.johnson@company.com',
          });
        }),
      ],
    },
  },
};
