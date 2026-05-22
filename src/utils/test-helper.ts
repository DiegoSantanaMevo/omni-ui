/**
 * Test utility function to verify strict type checking
 * This file is used to validate TypeScript configuration
 */

export interface TestUser {
  id: number;
  name: string;
  email?: string;
}

/**
 * Formats a user's display name
 * @param user - The user object
 * @returns Formatted display name
 */
export function formatUserName(user: TestUser): string {
  return `${user.name} (ID: ${user.id})`;
}

/**
 * Gets user email with fallback
 * @param user - The user object
 * @returns User email or default message
 */
export function getUserEmail(user: TestUser): string {
  // This tests exactOptionalPropertyTypes and strict null checks
  return user.email ?? 'No email provided';
}

/**
 * Test function for array operations with strict index access
 * @param items - Array of strings
 * @param index - Index to access
 * @returns Item at index or undefined
 */
export function getItemAtIndex(items: string[], index: number): string | undefined {
  // This tests noUncheckedIndexedAccess
  const item = items[index];
  return item;
}
