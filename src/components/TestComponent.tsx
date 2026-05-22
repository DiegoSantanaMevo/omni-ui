/**
 * Test component to verify TypeScript strict mode and path aliases
 */

import { formatUserName, type TestUser } from '@/utils/test-helper';

export interface TestComponentProps {
  user: TestUser;
  onUserClick?: (userId: number) => void;
}

/**
 * A simple test component to validate TypeScript configuration
 */
export function TestComponent({ user, onUserClick }: TestComponentProps) {
  const handleClick = () => {
    // This tests strict function types and optional chaining
    onUserClick?.(user.id);
  };

  return (
    <div onClick={handleClick}>
      <h2>{formatUserName(user)}</h2>
      {user.email && <p>Email: {user.email}</p>}
    </div>
  );
}
