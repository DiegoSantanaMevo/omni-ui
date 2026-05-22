import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PageContainer } from './PageContainer';

describe('PageContainer', () => {
  it('renders children', () => {
    render(<PageContainer><span>Content</span></PageContainer>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('applies mx-auto and w-full by default', () => {
    const { container } = render(<PageContainer>x</PageContainer>);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass('mx-auto', 'w-full');
  });

  it('applies responsive padding by default', () => {
    const { container } = render(<PageContainer>x</PageContainer>);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass('px-4');
  });

  it('does not apply padding when padding=false', () => {
    const { container } = render(<PageContainer padding={false}>x</PageContainer>);
    const el = container.firstChild as HTMLElement;
    expect(el).not.toHaveClass('px-4');
  });

  it('applies preset maxWidth class for "xl"', () => {
    const { container } = render(<PageContainer maxWidth="xl">x</PageContainer>);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass('max-w-screen-xl');
    expect(el).not.toHaveAttribute('style');
  });

  it('applies inline style for custom maxWidth value', () => {
    const { container } = render(<PageContainer maxWidth="800px">x</PageContainer>);
    const el = container.firstChild as HTMLElement;
    expect(el.style.maxWidth).toBe('800px');
  });

  it('applies default 1200px via inline style', () => {
    const { container } = render(<PageContainer>x</PageContainer>);
    const el = container.firstChild as HTMLElement;
    expect(el.style.maxWidth).toBe('1200px');
  });

  it('applies custom className', () => {
    const { container } = render(<PageContainer className="my-container">x</PageContainer>);
    expect(container.firstChild).toHaveClass('my-container');
  });

  describe('preset widths', () => {
    const presets = ['sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;
    presets.forEach((preset) => {
      it(`renders ${preset} preset without inline style`, () => {
        const { container } = render(<PageContainer maxWidth={preset}>x</PageContainer>);
        const el = container.firstChild as HTMLElement;
        expect(el.style.maxWidth).toBe('');
      });
    });
  });
});
