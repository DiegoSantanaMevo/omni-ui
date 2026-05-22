import { describe } from 'vitest';
import { fc, test } from '@fast-check/vitest';
import { filterOptions, highlightMatch } from './SearchableDropdown';

// ── Property 1: Case-insensitive filtering ─────────────────────────────────

describe('filterOptions — property-based tests', () => {
  test.prop([
    fc.array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 0, maxLength: 50 }),
    fc.string({ minLength: 0, maxLength: 15 }),
  ])('every result contains the query (case-insensitive)', (options, query) => {
    const results = filterOptions(options, query, (o) => o);
    const lower = query.toLowerCase().trim();
    if (lower === '') {
      // empty / whitespace query → all options returned
      return results.length === options.length;
    }
    return results.every((r) => r.toLowerCase().includes(lower));
  });

  test.prop([
    fc.array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 1, maxLength: 50 }),
  ])('filtering is stable: applying the same query twice yields the same result', (options) => {
    const query = 'a';
    const first = filterOptions(options, query, (o) => o);
    const second = filterOptions(options, query, (o) => o);
    return JSON.stringify(first) === JSON.stringify(second);
  });

  test.prop([
    fc.array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 0, maxLength: 50 }),
    fc.string({ minLength: 0, maxLength: 15 }),
  ])('result is a subset of input options', (options, query) => {
    const results = filterOptions(options, query, (o) => o);
    return results.every((r) => options.includes(r));
  });

  test.prop([
    fc.array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 0, maxLength: 50 }),
    fc.string({ minLength: 1, maxLength: 15 }),
  ])('uppercase and lowercase queries produce the same result set', (options, query) => {
    const lower = filterOptions(options, query.toLowerCase(), (o) => o);
    const upper = filterOptions(options, query.toUpperCase(), (o) => o);
    return JSON.stringify(lower) === JSON.stringify(upper);
  });

  test.prop([
    fc.array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 0, maxLength: 50 }),
  ])('empty query returns full options array', (options) => {
    const results = filterOptions(options, '', (o) => o);
    return results.length === options.length;
  });
});

// ── Property 2: Search highlighting ───────────────────────────────────────

describe('highlightMatch — property-based tests', () => {
  test.prop([
    fc.string({ minLength: 1, maxLength: 50 }),
    fc.string({ minLength: 1, maxLength: 15 }),
  ])('reconstructed text equals original label', (label, query) => {
    const nodes = highlightMatch(label, query);
    const reconstructed = nodes
      .map((n) => {
        if (typeof n === 'string') return n;
        // React element — extract children prop
        const el = n as { props?: { children?: unknown } };
        const child = el?.props?.children;
        return typeof child === 'string' ? child : '';
      })
      .join('');
    return reconstructed === label;
  });

  test.prop([
    fc.string({ minLength: 1, maxLength: 50 }),
  ])('empty query returns single-string node equal to label', (label) => {
    const nodes = highlightMatch(label, '');
    return nodes.length === 1 && nodes[0] === label;
  });

  test.prop([
    fc.string({ minLength: 1, maxLength: 50 }),
    fc.string({ minLength: 1, maxLength: 15 }),
  ])('result always has between 1 and 3 nodes', (label, query) => {
    const nodes = highlightMatch(label, query);
    return nodes.length >= 1 && nodes.length <= 3;
  });

  test.prop([
    // Guarantee the query is a non-whitespace substring of the label
    fc.string({ minLength: 1, maxLength: 20 }).chain((prefix) =>
      fc.stringMatching(/\S+/).filter((s) => s.length <= 10).chain((match) =>
        fc.string({ minLength: 0, maxLength: 20 }).map((suffix) => ({
          label: prefix + match + suffix,
          query: match,
        }))
      )
    ),
  ])('when query is a non-whitespace substring, exactly 3 nodes are returned', ({ label, query }) => {
    const nodes = highlightMatch(label, query);
    // highlightMatch returns [prefix, <mark>, suffix] = 3 nodes
    return nodes.length === 3;
  });
});
