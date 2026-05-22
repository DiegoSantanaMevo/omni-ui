import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';
import React from 'react';

/**
 * Input component provides a text input field with label, error states, and full accessibility support.
 * 
 * ## Features
 * - Label association with htmlFor attribute
 * - Error state with red border and error message
 * - Focus ring styling using Tailwind utilities
 * - Disabled state with appropriate styling
 * - Full ARIA labels and accessibility attributes
 * - React Hook Form integration via forwardRef
 */
const meta = {
  title: 'Forms/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text displayed above the input field',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text shown when input is empty',
    },
    error: {
      control: 'text',
      description: 'Error message displayed below the input field in red',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    value: {
      control: 'text',
      description: 'Current value of the input',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default input state with label and placeholder
 */
export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
  },
};

/**
 * Input with an error message
 * Shows red border and error text below the field
 */
export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    value: 'invalid-email',
    error: 'Please enter a valid email address',
  },
};

/**
 * Disabled input state
 * Shows grayed out styling and prevents interaction
 */
export const Disabled: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    disabled: true,
  },
};

/**
 * Disabled input with a value
 */
export const DisabledWithValue: Story = {
  args: {
    label: 'Email',
    value: 'user@example.com',
    disabled: true,
  },
};

/**
 * Input with a value (controlled)
 */
export const WithValue: Story = {
  args: {
    label: 'Username',
    value: 'johndoe',
    placeholder: 'Enter username',
  },
};

/**
 * Required field indicator
 * Shows how to indicate required fields
 */
export const Required: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    type: 'password',
    required: true,
  },
  render: (args) => (
    <Input 
      {...args} 
      label={
        <>
          {args.label} <span className="text-red-500">*</span>
        </>
      } 
    />
  ),
};

/**
 * Different input types
 * Demonstrates various HTML input types
 */
export const DifferentTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      <Input label="Text" type="text" placeholder="Enter text" />
      <Input label="Email" type="email" placeholder="Enter email" />
      <Input label="Password" type="password" placeholder="Enter password" />
      <Input label="Number" type="number" placeholder="Enter number" />
      <Input label="Tel" type="tel" placeholder="Enter phone" />
      <Input label="URL" type="url" placeholder="Enter URL" />
    </div>
  ),
};

/**
 * All states displayed together
 * Shows default, error, and disabled states side by side
 */
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      <Input 
        label="Default State" 
        placeholder="Enter text" 
      />
      <Input 
        label="With Value" 
        value="Some text content"
      />
      <Input 
        label="Error State" 
        value="invalid-input"
        error="This field has an error" 
      />
      <Input 
        label="Disabled State" 
        placeholder="Cannot edit"
        disabled 
      />
      <Input 
        label="Disabled with Value" 
        value="Read-only content"
        disabled 
      />
    </div>
  ),
};

/**
 * Form example with validation
 * Demonstrates a complete form with multiple inputs
 */
export const FormExample: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      name: '',
      email: '',
      phone: '',
    });
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const newErrors: Record<string, string> = {};
      
      if (!formData.name) newErrors.name = 'Name is required';
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
      if (!formData.phone) newErrors.phone = 'Phone is required';
      
      setErrors(newErrors);
      
      if (Object.keys(newErrors).length === 0) {
        alert('Form submitted successfully!');
      }
    };

    return (
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-96">
        <Input
          label="Full Name"
          placeholder="John Doe"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
        />
        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          error={errors.phone}
        />
        <button
          type="submit"
          className="mt-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Submit
        </button>
      </form>
    );
  },
};

/**
 * Focus state demonstration
 * Click on the input to see the focus ring
 */
export const FocusState: Story = {
  args: {
    label: 'Click to focus',
    placeholder: 'See the focus ring',
  },
  parameters: {
    docs: {
      description: {
        story: 'Click on the input field to see the focus ring styling using Tailwind ring utilities.',
      },
    },
  },
};
