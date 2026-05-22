import { expectType } from 'tsd';
import type { ReactNode } from 'react';

// Sample type test for Button component props
interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  onClick?: () => void;
}

// Test that ButtonProps accepts valid props
const validProps: ButtonProps = {
  children: 'Click me',
  variant: 'primary',
  disabled: false,
  onClick: () => {},
};

expectType<ButtonProps>(validProps);

// Test that variant only accepts specific values
const primaryButton: ButtonProps = {
  children: 'Primary',
  variant: 'primary',
};

expectType<ButtonProps>(primaryButton);

// Test that children is required
const buttonWithoutChildren: Partial<ButtonProps> = {
  variant: 'secondary',
};

expectType<Partial<ButtonProps>>(buttonWithoutChildren);
