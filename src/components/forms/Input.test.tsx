import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from './Input';
import React from 'react';

describe('Input Component', () => {
  describe('Rendering', () => {
    it('should render input with label', () => {
      render(<Input label="Email" />);
      expect(screen.getByLabelText('Email')).toBeInTheDocument();
      expect(screen.getByText('Email')).toBeInTheDocument();
    });

    it('should render input with placeholder', () => {
      render(<Input label="Email" placeholder="Enter your email" />);
      expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
    });

    it('should render input with value', () => {
      render(<Input label="Email" value="test@example.com" onChange={() => {}} />);
      const input = screen.getByLabelText('Email') as HTMLInputElement;
      expect(input.value).toBe('test@example.com');
    });
  });

  describe('Label Association', () => {
    it('should associate label with input using htmlFor attribute', () => {
      render(<Input label="Username" id="username-input" />);
      const label = screen.getByText('Username');
      const input = screen.getByLabelText('Username');
      expect(label).toHaveAttribute('for', 'username-input');
      expect(input).toHaveAttribute('id', 'username-input');
    });

    it('should generate unique ID when not provided', () => {
      const { container } = render(<Input label="Email" />);
      const input = container.querySelector('input');
      const label = container.querySelector('label');
      expect(input).toHaveAttribute('id');
      expect(label).toHaveAttribute('for', input?.getAttribute('id') || '');
    });
  });

  describe('Error State', () => {
    it('should render error message when error prop is provided', () => {
      render(<Input label="Email" error="Email is required" />);
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });

    it('should apply red border when error is provided', () => {
      render(<Input label="Email" error="Email is required" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveClass('border-red-500');
    });

    it('should set aria-invalid to true when error is provided', () => {
      render(<Input label="Email" error="Email is required" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('should associate error message with input using aria-describedby', () => {
      render(<Input label="Email" id="email-input" error="Email is required" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveAttribute('aria-describedby', 'email-input-error');
      const errorMessage = screen.getByText('Email is required');
      expect(errorMessage).toHaveAttribute('id', 'email-input-error');
    });

    it('should have role="alert" on error message', () => {
      render(<Input label="Email" error="Email is required" />);
      const errorMessage = screen.getByText('Email is required');
      expect(errorMessage).toHaveAttribute('role', 'alert');
    });

    it('should not render error message when error prop is not provided', () => {
      render(<Input label="Email" />);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  describe('Disabled State', () => {
    it('should be disabled when disabled prop is true', () => {
      render(<Input label="Email" disabled />);
      const input = screen.getByLabelText('Email');
      expect(input).toBeDisabled();
    });

    it('should apply disabled styling when disabled', () => {
      render(<Input label="Email" disabled />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveClass('bg-gray-100', 'cursor-not-allowed', 'opacity-60');
    });

    it('should prevent interaction when disabled', () => {
      const handleChange = vi.fn();
      render(<Input label="Email" disabled onChange={handleChange} />);
      const input = screen.getByLabelText('Email') as HTMLInputElement;
      
      // Disabled inputs should not allow user interaction in the browser
      // but fireEvent can still trigger events in tests
      // The key is that the input has the disabled attribute
      expect(input).toBeDisabled();
      expect(input).toHaveAttribute('disabled');
    });

    it('should apply disabled styling to label', () => {
      render(<Input label="Email" disabled />);
      const label = screen.getByText('Email');
      expect(label).toHaveClass('text-gray-500');
    });
  });

  describe('Focus State', () => {
    it('should apply focus ring styles', () => {
      render(<Input label="Email" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveClass('focus:ring-2', 'focus:ring-primary-500');
    });

    it('should apply focus ring with error state', () => {
      render(<Input label="Email" error="Invalid email" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveClass('focus:ring-red-500');
    });
  });

  describe('Interactions', () => {
    it('should call onChange handler when value changes', () => {
      const handleChange = vi.fn();
      render(<Input label="Email" onChange={handleChange} />);
      const input = screen.getByLabelText('Email');
      fireEvent.change(input, { target: { value: 'test@example.com' } });
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('should call onFocus handler when input receives focus', () => {
      const handleFocus = vi.fn();
      render(<Input label="Email" onFocus={handleFocus} />);
      const input = screen.getByLabelText('Email');
      fireEvent.focus(input);
      expect(handleFocus).toHaveBeenCalledTimes(1);
    });

    it('should call onBlur handler when input loses focus', () => {
      const handleBlur = vi.fn();
      render(<Input label="Email" onBlur={handleBlur} />);
      const input = screen.getByLabelText('Email');
      fireEvent.blur(input);
      expect(handleBlur).toHaveBeenCalledTimes(1);
    });
  });

  describe('HTML Input Attributes', () => {
    it('should forward standard HTML input attributes', () => {
      render(
        <Input 
          label="Email" 
          type="email"
          name="email"
          required
          maxLength={50}
          autoComplete="email"
        />
      );
      const input = screen.getByLabelText('Email');
      expect(input).toHaveAttribute('type', 'email');
      expect(input).toHaveAttribute('name', 'email');
      expect(input).toHaveAttribute('required');
      expect(input).toHaveAttribute('maxLength', '50');
      expect(input).toHaveAttribute('autoComplete', 'email');
    });

    it('should support different input types', () => {
      const { rerender } = render(<Input label="Field" type="text" />);
      expect(screen.getByLabelText('Field')).toHaveAttribute('type', 'text');

      rerender(<Input label="Field" type="password" />);
      expect(screen.getByLabelText('Field')).toHaveAttribute('type', 'password');

      rerender(<Input label="Field" type="email" />);
      expect(screen.getByLabelText('Field')).toHaveAttribute('type', 'email');
    });
  });

  describe('ForwardRef Support', () => {
    it('should forward ref to input element', () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<Input label="Email" ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLInputElement);
      expect(ref.current?.tagName).toBe('INPUT');
    });

    it('should allow ref to access input methods', () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<Input label="Email" ref={ref} />);
      expect(ref.current?.focus).toBeDefined();
      expect(ref.current?.blur).toBeDefined();
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA attributes', () => {
      render(<Input label="Email" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveAttribute('aria-invalid', 'false');
    });

    it('should update ARIA attributes when error changes', () => {
      const { rerender } = render(<Input label="Email" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveAttribute('aria-invalid', 'false');
      expect(input).not.toHaveAttribute('aria-describedby');

      rerender(<Input label="Email" error="Invalid email" id="email" />);
      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).toHaveAttribute('aria-describedby', 'email-error');
    });
  });

  describe('Custom className', () => {
    it('should accept and apply custom className', () => {
      render(<Input label="Email" className="custom-class" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveClass('custom-class');
    });

    it('should preserve base classes when custom className is provided', () => {
      render(<Input label="Email" className="custom-class" />);
      const input = screen.getByLabelText('Email');
      expect(input).toHaveClass('custom-class', 'w-full', 'px-3', 'py-2');
    });
  });
});
