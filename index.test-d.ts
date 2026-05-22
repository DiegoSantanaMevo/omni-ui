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
