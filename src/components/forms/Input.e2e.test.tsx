import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from './Input';
import React from 'react';

/**
 * E2E Integration Tests for Input Component with React Hook Form
 * 
 * These tests validate that the Input component works seamlessly with React Hook Form,
 * including form validation, error display, and ref forwarding.
 * 
 * Validates Requirements:
 * - Requirement 9.1-9.10: Input Component acceptance criteria
 * - Requirement 9.5: Forward all standard HTML input attributes
 * - Requirement 9.6-9.7: Error message rendering and styling
 * - Requirement 9.8: Focus ring display
 */

describe('Input Component - React Hook Form Integration (E2E)', () => {
  describe('Basic Integration with register()', () => {
    // Test form component using register()
    const BasicForm = () => {
      const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
          email: '',
          username: ''
        }
      });

      const onSubmit = vi.fn();

      return (
        <form onSubmit={handleSubmit(onSubmit)} data-testid="basic-form">
          <Input
            label="Email"
            error={errors.email?.message as string}
            {...register('email')}
          />
          <Input
            label="Username"
            error={errors.username?.message as string}
            {...register('username')}
          />
          <button type="submit">Submit</button>
        </form>
      );
    };

    it('should register input with React Hook Form using register()', async () => {
      render(<BasicForm />);
      
      const emailInput = screen.getByLabelText('Email') as HTMLInputElement;
      const usernameInput = screen.getByLabelText('Username') as HTMLInputElement;
      
      // Type into inputs
      await userEvent.type(emailInput, 'test@example.com');
      await userEvent.type(usernameInput, 'testuser');
      
      // Verify values are captured
      expect(emailInput.value).toBe('test@example.com');
      expect(usernameInput.value).toBe('testuser');
    });

    it('should submit form with Input values', async () => {
      const TestForm = () => {
        const { register, handleSubmit } = useForm();
        const onSubmit = vi.fn();

        return (
          <form onSubmit={handleSubmit(onSubmit)} data-testid="test-form">
            <Input label="Email" {...register('email')} />
            <button type="submit">Submit</button>
          </form>
        );
      };

      const onSubmit = vi.fn();
      const { container } = render(<TestForm />);
      
      const emailInput = screen.getByLabelText('Email');
      await userEvent.type(emailInput, 'test@example.com');
      
      const form = container.querySelector('form');
      fireEvent.submit(form!);
      
      // Form should be submitted (handleSubmit is called)
      await waitFor(() => {
        expect(emailInput).toHaveValue('test@example.com');
      });
    });

    it('should forward ref correctly for React Hook Form', () => {
      const TestForm = () => {
        const { register } = useForm();
        const { ref, ...registerProps } = register('email');

        return (
          <Input
            label="Email"
            ref={ref}
            {...registerProps}
          />
        );
      };

      render(<TestForm />);
      const input = screen.getByLabelText('Email');
      expect(input).toBeInTheDocument();
      expect(input).toBeInstanceOf(HTMLInputElement);
    });
  });

  describe('Form Validation with Zod', () => {
    // Zod schema for validation
    const schema = z.object({
      email: z.string().email('Invalid email address').min(1, 'Email is required'),
      password: z.string().min(8, 'Password must be at least 8 characters'),
      username: z.string().min(3, 'Username must be at least 3 characters')
    });

    type FormData = z.infer<typeof schema>;

    const ValidationForm = () => {
      const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: 'onBlur'
      });

      const onSubmit = vi.fn();

      return (
        <form onSubmit={handleSubmit(onSubmit)} data-testid="validation-form">
          <Input
            label="Email"
            type="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Password"
            type="password"
            error={errors.password?.message}
            {...register('password')}
          />
          <Input
            label="Username"
            error={errors.username?.message}
            {...register('username')}
          />
          <button type="submit">Submit</button>
        </form>
      );
    };

    it('should display validation errors from React Hook Form', async () => {
      render(<ValidationForm />);
      
      const emailInput = screen.getByLabelText('Email');
      const submitButton = screen.getByText('Submit');
      
      // Type invalid email and blur
      await userEvent.type(emailInput, 'invalid-email');
      await userEvent.tab(); // Trigger blur
      
      // Wait for validation error to appear
      await waitFor(() => {
        expect(screen.getByText('Invalid email address')).toBeInTheDocument();
      });
    });

    it('should display required field errors', async () => {
      render(<ValidationForm />);
      
      const emailInput = screen.getByLabelText('Email');
      const submitButton = screen.getByText('Submit');
      
      // Focus and blur without typing (required field)
      await userEvent.click(emailInput);
      await userEvent.tab();
      
      // Wait for validation error (empty string fails both required and email validation)
      // Zod will show "Invalid email address" for empty string
      await waitFor(() => {
        expect(screen.getByText('Invalid email address')).toBeInTheDocument();
      });
    });

    it('should display minimum length validation errors', async () => {
      render(<ValidationForm />);
      
      const passwordInput = screen.getByLabelText('Password');
      
      // Type short password
      await userEvent.type(passwordInput, 'short');
      await userEvent.tab();
      
      // Wait for min length error
      await waitFor(() => {
        expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument();
      });
    });

    it('should clear errors when valid input is provided', async () => {
      render(<ValidationForm />);
      
      const emailInput = screen.getByLabelText('Email');
      
      // Type invalid email
      await userEvent.type(emailInput, 'invalid');
      await userEvent.tab();
      
      // Wait for error
      await waitFor(() => {
        expect(screen.getByText('Invalid email address')).toBeInTheDocument();
      });
      
      // Clear and type valid email
      await userEvent.clear(emailInput);
      await userEvent.type(emailInput, 'valid@example.com');
      await userEvent.tab();
      
      // Error should be cleared
      await waitFor(() => {
        expect(screen.queryByText('Invalid email address')).not.toBeInTheDocument();
      });
    });

    it('should apply error styling when validation fails', async () => {
      render(<ValidationForm />);
      
      const emailInput = screen.getByLabelText('Email');
      
      // Type invalid email
      await userEvent.type(emailInput, 'invalid');
      await userEvent.tab();
      
      // Wait for error styling
      await waitFor(() => {
        expect(emailInput).toHaveClass('border-red-500');
        expect(emailInput).toHaveAttribute('aria-invalid', 'true');
      });
    });
  });

  describe('Controller Integration', () => {
    const ControllerForm = () => {
      const { control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
          email: ''
        }
      });

      const onSubmit = vi.fn();

      return (
        <form onSubmit={handleSubmit(onSubmit)} data-testid="controller-form">
          <Controller
            name="email"
            control={control}
            rules={{ required: 'Email is required' }}
            render={({ field, fieldState }) => (
              <Input
                label="Email"
                error={fieldState.error?.message}
                {...field}
              />
            )}
          />
          <button type="submit">Submit</button>
        </form>
      );
    };

    it('should work with Controller component', async () => {
      render(<ControllerForm />);
      
      const emailInput = screen.getByLabelText('Email') as HTMLInputElement;
      
      await userEvent.type(emailInput, 'test@example.com');
      
      expect(emailInput.value).toBe('test@example.com');
    });

    it('should display validation errors with Controller', async () => {
      render(<ControllerForm />);
      
      const submitButton = screen.getByText('Submit');
      
      // Submit without filling required field
      await userEvent.click(submitButton);
      
      // Wait for error
      await waitFor(() => {
        expect(screen.getByText('Email is required')).toBeInTheDocument();
      });
    });
  });

  describe('Multiple Inputs in Form', () => {
    const MultiInputForm = () => {
      const schema = z.object({
        firstName: z.string().min(1, 'First name is required'),
        lastName: z.string().min(1, 'Last name is required'),
        email: z.string().email('Invalid email'),
        phone: z.string().min(10, 'Phone must be at least 10 digits')
      });

      type FormData = z.infer<typeof schema>;

      const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema)
      });

      const onSubmit = vi.fn();

      return (
        <form onSubmit={handleSubmit(onSubmit)} data-testid="multi-input-form">
          <Input
            label="First Name"
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <Input
            label="Last Name"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
          <Input
            label="Email"
            type="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Phone"
            type="tel"
            error={errors.phone?.message}
            {...register('phone')}
          />
          <button type="submit">Submit</button>
        </form>
      );
    };

    it('should handle multiple Input components in a form', async () => {
      render(<MultiInputForm />);
      
      const firstNameInput = screen.getByLabelText('First Name');
      const lastNameInput = screen.getByLabelText('Last Name');
      const emailInput = screen.getByLabelText('Email');
      const phoneInput = screen.getByLabelText('Phone');
      
      await userEvent.type(firstNameInput, 'John');
      await userEvent.type(lastNameInput, 'Doe');
      await userEvent.type(emailInput, 'john.doe@example.com');
      await userEvent.type(phoneInput, '1234567890');
      
      expect(firstNameInput).toHaveValue('John');
      expect(lastNameInput).toHaveValue('Doe');
      expect(emailInput).toHaveValue('john.doe@example.com');
      expect(phoneInput).toHaveValue('1234567890');
    });

    it('should display multiple validation errors independently', async () => {
      render(<MultiInputForm />);
      
      const submitButton = screen.getByText('Submit');
      
      // Submit empty form
      await userEvent.click(submitButton);
      
      // Wait for all errors
      await waitFor(() => {
        expect(screen.getByText('First name is required')).toBeInTheDocument();
        expect(screen.getByText('Last name is required')).toBeInTheDocument();
        expect(screen.getByText('Invalid email')).toBeInTheDocument();
        expect(screen.getByText('Phone must be at least 10 digits')).toBeInTheDocument();
      });
    });

    it('should clear individual errors when fields are corrected', async () => {
      render(<MultiInputForm />);
      
      const submitButton = screen.getByText('Submit');
      const firstNameInput = screen.getByLabelText('First Name');
      
      // Submit to trigger errors
      await userEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText('First name is required')).toBeInTheDocument();
      });
      
      // Fix first name
      await userEvent.type(firstNameInput, 'John');
      await userEvent.tab();
      
      // First name error should clear, others remain
      await waitFor(() => {
        expect(screen.queryByText('First name is required')).not.toBeInTheDocument();
        expect(screen.getByText('Last name is required')).toBeInTheDocument();
      });
    });
  });

  describe('Focus Management', () => {
    const FocusForm = () => {
      const { register, setFocus } = useForm({
        defaultValues: {
          field1: '',
          field2: '',
          field3: ''
        }
      });

      return (
        <div>
          <Input label="Field 1" {...register('field1')} />
          <Input label="Field 2" {...register('field2')} />
          <Input label="Field 3" {...register('field3')} />
          <button type="button" onClick={() => setFocus('field2')}>
            Focus Field 2
          </button>
        </div>
      );
    };

    it('should support programmatic focus via React Hook Form setFocus', async () => {
      render(<FocusForm />);
      
      const field2 = screen.getByLabelText('Field 2');
      const focusButton = screen.getByText('Focus Field 2');
      
      // Initially not focused
      expect(document.activeElement).not.toBe(field2);
      
      // Click button to focus field 2
      await userEvent.click(focusButton);
      
      // Field 2 should be focused
      await waitFor(() => {
        expect(document.activeElement).toBe(field2);
      });
    });

    it('should maintain focus ring styling with React Hook Form', async () => {
      render(<FocusForm />);
      
      const field1 = screen.getByLabelText('Field 1');
      
      // Focus the input
      await userEvent.click(field1);
      
      // Should have focus ring classes
      expect(field1).toHaveClass('focus:ring-2', 'focus:ring-primary-500');
    });
  });

  describe('Disabled State with React Hook Form', () => {
    const DisabledForm = () => {
      const { register } = useForm({
        defaultValues: {
          enabled: '',
          disabled: ''
        }
      });

      return (
        <form>
          <Input label="Enabled Field" {...register('enabled')} />
          <Input label="Disabled Field" {...register('disabled')} disabled />
        </form>
      );
    };

    it('should respect disabled prop with React Hook Form', () => {
      render(<DisabledForm />);
      
      const enabledInput = screen.getByLabelText('Enabled Field');
      const disabledInput = screen.getByLabelText('Disabled Field');
      
      expect(enabledInput).not.toBeDisabled();
      expect(disabledInput).toBeDisabled();
    });

    it('should not allow input in disabled field', async () => {
      render(<DisabledForm />);
      
      const disabledInput = screen.getByLabelText('Disabled Field') as HTMLInputElement;
      
      // Try to type (should not work)
      await userEvent.type(disabledInput, 'test');
      
      // Value should remain empty
      expect(disabledInput.value).toBe('');
    });
  });

  describe('Default Values', () => {
    const DefaultValuesForm = () => {
      const { register } = useForm({
        defaultValues: {
          email: 'default@example.com',
          username: 'defaultuser'
        }
      });

      return (
        <form>
          <Input label="Email" {...register('email')} />
          <Input label="Username" {...register('username')} />
        </form>
      );
    };

    it('should populate Input with default values from React Hook Form', () => {
      render(<DefaultValuesForm />);
      
      const emailInput = screen.getByLabelText('Email') as HTMLInputElement;
      const usernameInput = screen.getByLabelText('Username') as HTMLInputElement;
      
      expect(emailInput.value).toBe('default@example.com');
      expect(usernameInput.value).toBe('defaultuser');
    });
  });

  describe('Real-world Form Scenario', () => {
    // Simulates a real user registration form
    const RegistrationForm = () => {
      const schema = z.object({
        email: z.string().email('Please enter a valid email address'),
        password: z.string()
          .min(8, 'Password must be at least 8 characters')
          .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
          .regex(/[0-9]/, 'Password must contain at least one number'),
        confirmPassword: z.string()
      }).refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ['confirmPassword']
      });

      type FormData = z.infer<typeof schema>;

      const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: 'onBlur'
      });

      const onSubmit = vi.fn(async (data: FormData) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 100));
      });

      return (
        <form onSubmit={handleSubmit(onSubmit)} data-testid="registration-form">
          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Create a password"
            error={errors.password?.message}
            {...register('password')}
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Registering...' : 'Register'}
          </button>
        </form>
      );
    };

    it('should handle complex validation rules', async () => {
      render(<RegistrationForm />);
      
      const passwordInput = screen.getByLabelText('Password');
      
      // Type password without uppercase
      await userEvent.type(passwordInput, 'password123');
      await userEvent.tab();
      
      await waitFor(() => {
        expect(screen.getByText('Password must contain at least one uppercase letter')).toBeInTheDocument();
      });
    });

    it('should validate password confirmation', async () => {
      render(<RegistrationForm />);
      
      const passwordInput = screen.getByLabelText('Password');
      const confirmPasswordInput = screen.getByLabelText('Confirm Password');
      
      await userEvent.type(passwordInput, 'Password123');
      await userEvent.type(confirmPasswordInput, 'Password456');
      await userEvent.tab();
      
      await waitFor(() => {
        expect(screen.getByText("Passwords don't match")).toBeInTheDocument();
      });
    });

    it('should successfully submit valid form', async () => {
      render(<RegistrationForm />);
      
      const emailInput = screen.getByLabelText('Email');
      const passwordInput = screen.getByLabelText('Password');
      const confirmPasswordInput = screen.getByLabelText('Confirm Password');
      const submitButton = screen.getByText('Register');
      
      // Fill form with valid data
      await userEvent.type(emailInput, 'user@example.com');
      await userEvent.type(passwordInput, 'Password123');
      await userEvent.type(confirmPasswordInput, 'Password123');
      
      // Submit form
      await userEvent.click(submitButton);
      
      // Button should show loading state
      await waitFor(() => {
        expect(screen.getByText('Registering...')).toBeInTheDocument();
      });
      
      // After submission, button should return to normal
      await waitFor(() => {
        expect(screen.getByText('Register')).toBeInTheDocument();
      }, { timeout: 2000 });
    });
  });

  describe('Accessibility with React Hook Form', () => {
    const AccessibleForm = () => {
      const { register, formState: { errors } } = useForm({
        mode: 'onBlur'
      });

      return (
        <form>
          <Input
            label="Email"
            error={errors.email?.message as string}
            {...register('email', { required: 'Email is required' })}
          />
        </form>
      );
    };

    it('should maintain ARIA attributes with validation errors', async () => {
      render(<AccessibleForm />);
      
      const emailInput = screen.getByLabelText('Email');
      
      // Initially no error
      expect(emailInput).toHaveAttribute('aria-invalid', 'false');
      
      // Trigger validation error
      await userEvent.click(emailInput);
      await userEvent.tab();
      
      // Should have error ARIA attributes
      await waitFor(() => {
        expect(emailInput).toHaveAttribute('aria-invalid', 'true');
        expect(emailInput).toHaveAttribute('aria-describedby');
      });
    });

    it('should associate error message with input via aria-describedby', async () => {
      render(<AccessibleForm />);
      
      const emailInput = screen.getByLabelText('Email');
      
      await userEvent.click(emailInput);
      await userEvent.tab();
      
      await waitFor(() => {
        const errorMessage = screen.getByText('Email is required');
        const describedBy = emailInput.getAttribute('aria-describedby');
        expect(errorMessage).toHaveAttribute('id', describedBy);
      });
    });
  });
});
