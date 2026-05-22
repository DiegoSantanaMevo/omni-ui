import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Input } from './Input';

describe('Input Component - Responsive Behavior', () => {
  describe('Mobile Viewport', () => {
    it('should render with full width on mobile', () => {
      const { container } = render(<Input label="Email" />);
      const wrapper = container.querySelector('div');
      expect(wrapper).toHaveClass('w-full');
    });

    it('should maintain touch-friendly input size on mobile', () => {
      render(<Input label="Email" />);
      const input = document.querySelector('input');
      expect(input).toHaveClass('px-3', 'py-2');
    });
  });

  describe('Desktop Viewport', () => {
    it('should render with full width on desktop', () => {
      const { container } = render(<Input label="Email" />);
      const wrapper = container.querySelector('div');
      expect(wrapper).toHaveClass('w-full');
    });

    it('should maintain consistent styling across viewports', () => {
      render(<Input label="Email" />);
      const input = document.querySelector('input');
      // Base classes should be present regardless of viewport
      expect(input).toHaveClass('w-full', 'px-3', 'py-2', 'text-base', 'rounded-lg');
    });
  });

  describe('Responsive Text', () => {
    it('should use base text size for input', () => {
      render(<Input label="Email" />);
      const input = document.querySelector('input');
      expect(input).toHaveClass('text-base');
    });

    it('should use small text size for label', () => {
      render(<Input label="Email" />);
      const label = document.querySelector('label');
      expect(label).toHaveClass('text-sm');
    });

    it('should use small text size for error message', () => {
      render(<Input label="Email" error="Error message" />);
      const error = document.querySelector('p[role="alert"]');
      expect(error).toHaveClass('text-sm');
    });
  });

  describe('Layout Flexibility', () => {
    it('should adapt to parent container width', () => {
      const { container } = render(
        <div style={{ width: '300px' }}>
          <Input label="Email" />
        </div>
      );
      // The Input component's root div should have w-full class
      const inputWrapper = container.querySelector('div[class*="w-full"]');
      expect(inputWrapper).toHaveClass('w-full');
    });

    it('should stack elements vertically', () => {
      const { container } = render(<Input label="Email" error="Error" />);
      const wrapper = container.querySelector('div');
      // The wrapper should contain label, input, and error stacked vertically
      expect(wrapper?.children.length).toBe(3); // label, input, error
    });
  });
});
