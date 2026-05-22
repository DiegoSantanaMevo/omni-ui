import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { SkeletonLoader, SkeletonBlock } from './SkeletonLoader';

describe('SkeletonLoader', () => {
  describe('table variant', () => {
    it('renders with aria-busy on the wrapper', () => {
      const { container } = render(<SkeletonLoader variant="table" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveAttribute('aria-busy', 'true');
    });

    it('renders default 3 data rows plus header row', () => {
      const { container } = render(<SkeletonLoader variant="table" />);
      const rows = container.querySelectorAll('.mb-3, .mb-4');
      expect(rows.length).toBe(4); // 1 header + 3 rows
    });

    it('renders custom row count', () => {
      const { container } = render(<SkeletonLoader variant="table" rows={5} />);
      const dataRows = container.querySelectorAll('.mb-3');
      expect(dataRows.length).toBe(5);
    });

    it('applies custom className', () => {
      const { container } = render(<SkeletonLoader variant="table" className="my-class" />);
      expect(container.firstChild).toHaveClass('my-class');
    });
  });

  describe('card variant', () => {
    it('renders card skeleton with aria-busy', () => {
      const { container } = render(<SkeletonLoader variant="card" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveAttribute('aria-busy', 'true');
    });

    it('renders card skeleton blocks', () => {
      const { container } = render(<SkeletonLoader variant="card" />);
      const blocks = container.querySelectorAll('.animate-pulse');
      expect(blocks.length).toBeGreaterThan(0);
    });
  });

  describe('detail variant', () => {
    it('renders detail skeleton with aria-busy', () => {
      const { container } = render(<SkeletonLoader variant="detail" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveAttribute('aria-busy', 'true');
    });

    it('renders custom row count for detail', () => {
      const { container } = render(<SkeletonLoader variant="detail" rows={6} />);
      const rows = container.querySelectorAll('.mb-4');
      expect(rows.length).toBe(6);
    });
  });
});

describe('SkeletonBlock', () => {
  it('renders with animate-pulse class', () => {
    const { container } = render(<SkeletonBlock />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass('animate-pulse');
  });

  it('renders with aria-busy and aria-label', () => {
    const { container } = render(<SkeletonBlock />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveAttribute('aria-busy', 'true');
    expect(el).toHaveAttribute('aria-label', 'Loading');
  });

  it('applies custom className', () => {
    const { container } = render(<SkeletonBlock className="h-8 w-32" />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass('h-8');
    expect(el).toHaveClass('w-32');
  });
});

describe('SkeletonLoader snapshots', () => {
  it('table variant matches snapshot', () => {
    const { container } = render(<SkeletonLoader variant="table" rows={2} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('card variant matches snapshot', () => {
    const { container } = render(<SkeletonLoader variant="card" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('detail variant matches snapshot', () => {
    const { container } = render(<SkeletonLoader variant="detail" rows={2} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
