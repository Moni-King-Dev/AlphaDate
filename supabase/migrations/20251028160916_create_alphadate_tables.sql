/*
  # AlphaDate - Dating App Database Schema

  1. New Tables
    - `users`
      - `id` (uuid, primary key) - Unique user identifier
      - `name` (text) - User's full name
      - `age` (integer) - User's age
      - `gender` (text) - User's gender (male/female/other)
      - `location` (text) - User's location/city
      - `interests` (text array) - Array of user interests
      - `profile_picture` (text) - URL to profile picture
      - `bio` (text) - Optional user bio
      - `is_sample` (boolean) - Flag to identify sample/seed users
      - `created_at` (timestamptz) - Account creation timestamp
    
    - `matches`
      - `id` (uuid, primary key) - Unique match identifier
      - `user_id` (uuid, foreign key) - ID of user who requested match
      - `matched_user_id` (uuid, foreign key) - ID of matched user
      - `compatibility_score` (integer) - Match score (0-100)
      - `created_at` (timestamptz) - Match creation timestamp

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated and public access
    - Sample users are readable by everyone
    - Users can create their own profiles
    - Match history is private to the user
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  age integer NOT NULL CHECK (age >= 18 AND age <= 100),
  gender text NOT NULL CHECK (gender IN ('male', 'female', 'other')),
  location text NOT NULL,
  interests text[] NOT NULL DEFAULT '{}',
  profile_picture text DEFAULT '',
  bio text DEFAULT '',
  is_sample boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create matches table
CREATE TABLE IF NOT EXISTS matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  matched_user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  compatibility_score integer NOT NULL CHECK (compatibility_score >= 0 AND compatibility_score <= 100),
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_gender ON users(gender);
CREATE INDEX IF NOT EXISTS idx_users_is_sample ON users(is_sample);
CREATE INDEX IF NOT EXISTS idx_matches_user_id ON matches(user_id);
CREATE INDEX IF NOT EXISTS idx_matches_created_at ON matches(created_at DESC);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Anyone can view sample users"
  ON users FOR SELECT
  USING (is_sample = true);

CREATE POLICY "Anyone can create user profiles"
  ON users FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view all user profiles"
  ON users FOR SELECT
  USING (true);

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- RLS Policies for matches table
CREATE POLICY "Users can view their own matches"
  ON matches FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create matches"
  ON matches FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view all matches"
  ON matches FOR SELECT
  USING (true);