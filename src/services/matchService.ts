import { UserProfile, MatchResult } from '../types';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080';

export async function findMatch(userProfile: UserProfile): Promise<MatchResult> {
  const response = await fetch(`${BACKEND_URL}/api/match`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userProfile),
  });

  if (!response.ok) {
    let message = 'Failed to find match';
    try {
      const error = await response.json();
      if (error && typeof error.error === 'string') {
        message = error.error;
      }
    } catch {
      // ignore parse errors and use default message
    }
    throw new Error(message);
  }

  return (await response.json()) as MatchResult;
}
