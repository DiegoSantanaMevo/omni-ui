/**
 * Comprehensive test file to verify TypeScript strict mode configuration
 * This file should compile without errors, demonstrating that all strict checks are working
 */

// Test 1: strict null checks
function testStrictNullChecks(value: string | null): string {
  // This should require explicit null check
  if (value === null) {
    return 'default';
  }
  return value.toUpperCase();
}

// Test 2: noUncheckedIndexedAccess
function testIndexedAccess(arr: string[]): string {
  const item = arr[0]; // item is string | undefined
  // Must handle undefined case
  return item ?? 'empty';
}

// Test 3: exactOptionalPropertyTypes
interface Config {
  name: string;
  description?: string; // Can be string or undefined, but NOT null
}

function testExactOptional(config: Config): string {
  return config.description ?? 'No description';
}

// Test 4: noImplicitReturns
function testNoImplicitReturns(value: number): string {
  if (value > 0) {
    return 'positive';
  } else if (value < 0) {
    return 'negative';
  }
  // Must have explicit return for all code paths
  return 'zero';
}

// Test 5: noFallthroughCasesInSwitch
function testNoFallthrough(value: string): number {
  switch (value) {
    case 'one':
      return 1;
    case 'two':
      return 2;
    case 'three':
      return 3;
    default:
      return 0;
  }
}

// Test 6: noUnusedLocals and noUnusedParameters are enforced
export function testExports(): void {
  // All functions must be used or exported
  const result1 = testStrictNullChecks('test');
  const result2 = testIndexedAccess(['a', 'b']);
  const result3 = testExactOptional({ name: 'test' });
  const result4 = testNoImplicitReturns(5);
  const result5 = testNoFallthrough('one');
  
  // Use the results to avoid unused variable warnings
  console.log(result1, result2, result3, result4, result5);
}

// Test 7: noPropertyAccessFromIndexSignature
interface Dictionary {
  [key: string]: string;
}

function testPropertyAccess(dict: Dictionary, key: string): string {
  // Must use bracket notation for index signature properties
  return dict[key] ?? 'not found';
}

// Test 8: noImplicitOverride
class BaseClass {
  method(): void {
    console.log('base');
  }
}

class DerivedClass extends BaseClass {
  // Must use override keyword when overriding
  override method(): void {
    console.log('derived');
  }
}

// Export to ensure no unused warnings
export { testPropertyAccess, DerivedClass };
