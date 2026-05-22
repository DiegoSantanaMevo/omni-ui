import { describe } from 'vitest';
import { fc, test } from '@fast-check/vitest';
import { validateFileType, validateFileSize } from './FileDropZone';

function makeFile(name: string, type: string, size: number): File {
  return new File(['x'.repeat(Math.max(size, 1))], name, { type });
}

// ── Property 3: File type validation ──────────────────────────────────────

describe('validateFileType — property-based tests', () => {
  test.prop([
    fc.string({ minLength: 1, maxLength: 20 }),
    fc.string({ minLength: 1, maxLength: 20 }),
  ])('empty accept string always returns true', (name, mimeType) => {
    const file = makeFile(name, mimeType, 10);
    return validateFileType(file, '') === true;
  });

  test.prop([
    // Generate a MIME type with a category, e.g. "image/jpeg"
    fc.record({
      category: fc.constantFrom('image', 'video', 'audio', 'text', 'application'),
      subtype: fc.stringMatching(/^[a-z0-9]+$/),
    }),
  ])('wildcard category/* accepts any matching MIME', ({ category, subtype }) => {
    const mimeType = `${category}/${subtype}`;
    const file = makeFile('file', mimeType, 10);
    return validateFileType(file, `${category}/*`) === true;
  });

  test.prop([
    fc.record({
      category: fc.constantFrom('image', 'video', 'audio', 'text', 'application'),
      subtype: fc.stringMatching(/^[a-z0-9]+$/),
    }),
    fc.record({
      otherCategory: fc.constantFrom('image', 'video', 'audio', 'text', 'application'),
    }),
  ])(
    'wildcard category/* rejects a different category',
    ({ category, subtype }, { otherCategory }) => {
      // skip when same category (would be a valid match)
      if (category === otherCategory) return true;
      const mimeType = `${category}/${subtype}`;
      const file = makeFile('file', mimeType, 10);
      return validateFileType(file, `${otherCategory}/*`) === false;
    }
  );

  test.prop([
    fc.stringMatching(/^[a-z]+\/[a-z0-9]+$/),
  ])('exact MIME match returns true for itself', (mimeType) => {
    const file = makeFile('file', mimeType, 10);
    return validateFileType(file, mimeType) === true;
  });

  test.prop([
    fc.stringMatching(/^[a-z]+$/),
  ])('extension match is case-insensitive', (ext) => {
    const fileName = `file.${ext.toUpperCase()}`;
    const file = makeFile(fileName, 'application/octet-stream', 10);
    return validateFileType(file, `.${ext.toLowerCase()}`) === true;
  });
});

// ── Property 4: File size validation ──────────────────────────────────────

describe('validateFileSize — property-based tests', () => {
  test.prop([
    fc.integer({ min: 1, max: 10_000_000 }),
    fc.integer({ min: 0, max: 10_000_000 }),
  ])('validates size correctly: file.size <= maxSize ↔ valid', (fileSize, maxSize) => {
    const file = makeFile('f', 'text/plain', fileSize);
    const result = validateFileSize(file, maxSize);
    return result === (file.size <= maxSize);
  });

  test.prop([
    fc.integer({ min: 1, max: 10_000_000 }),
  ])('file is always valid when maxSize equals its size', (size) => {
    const file = makeFile('f', 'text/plain', size);
    return validateFileSize(file, file.size) === true;
  });

  test.prop([
    fc.integer({ min: 1, max: 10_000_000 }),
  ])('file is always invalid when maxSize is 0 but size > 0', (size) => {
    const file = makeFile('f', 'text/plain', size);
    return validateFileSize(file, 0) === false;
  });

  test.prop([
    fc.integer({ min: 2, max: 10_000_000 }),
  ])('file of size N-1 is valid for maxSize N', (maxSize) => {
    const file = makeFile('f', 'text/plain', maxSize - 1);
    return validateFileSize(file, maxSize) === true;
  });

  test.prop([
    fc.integer({ min: 1, max: 9_999_999 }),
  ])('file of size N+1 is invalid for maxSize N', (maxSize) => {
    const file = makeFile('f', 'text/plain', maxSize + 1);
    return validateFileSize(file, maxSize) === false;
  });
});
