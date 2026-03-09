export interface UserProfile {
  id?: string;
  name: string;
  age: number;
  gender: string;
  location: string;
  interests: string[];
  profile_picture?: string;
  bio?: string;
}

export interface MatchResult {
  user: UserProfile;
  compatibilityScore: number;
}

export type Page = 'home' | 'profile' | 'matching' | 'result';
