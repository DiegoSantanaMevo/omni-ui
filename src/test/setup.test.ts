import { describe, it, expect } from 'vitest';
import { test, fc } from '@fast-check/vitest';

describe('Testing Infrastructure', () => {
  it('should run basic unit tests', () => {
    expect(true).toBe(true);
  });

  it('should have @testing-library/jest-dom matchers available', () => {
    const element = document.createElement('div');
    element.textContent = 'Hello World';
    document.body.appendChild(element);
    expect(element).toBeInTheDocument();
    document.body.removeChild(element);
  });

  test.prop([fc.integer(), fc.integer()])(
    'should run property-based tests with fast-check',
    (a, b) => {
      // Property: addition is commutative
      expect(a + b).toBe(b + a);
    }
  );

  it('should have jsdom environment available', () => {
    expect(window).toBeDefined();
    expect(document).toBeDefined();
    expect(document.createElement).toBeDefined();
  });

  it('should have window.matchMedia mocked', () => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    expect(mediaQuery).toBeDefined();
    expect(mediaQuery.matches).toBe(false);
  });

  it('should have IntersectionObserver mocked', () => {
    expect(IntersectionObserver).toBeDefined();
    const observer = new IntersectionObserver(() => {});
    expect(observer).toBeDefined();
    expect(observer.observe).toBeDefined();
  });

  it('should have ResizeObserver mocked', () => {
    expect(ResizeObserver).toBeDefined();
    const observer = new ResizeObserver(() => {});
    expect(observer).toBeDefined();
    expect(observer.observe).toBeDefined();
  });
});
