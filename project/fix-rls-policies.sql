-- Fix RLS Policies for Admin Panel
-- Run this in your Supabase SQL Editor

-- Drop existing policies for donations table
DROP POLICY IF EXISTS "Anyone can insert donations" ON donations;
DROP POLICY IF EXISTS "Authenticated users can read donations" ON donations;
DROP POLICY IF EXISTS "Authenticated users can update donations" ON donations;

-- Create new policies that allow all operations for admin panel
CREATE POLICY "Allow all operations on donations"
  ON donations
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Alternative: If you want more restrictive policies, use these instead:
-- CREATE POLICY "Allow insert donations"
--   ON donations
--   FOR INSERT
--   TO anon, authenticated
--   WITH CHECK (true);

-- CREATE POLICY "Allow read donations"
--   ON donations
--   FOR SELECT
--   TO anon, authenticated
--   USING (true);

-- CREATE POLICY "Allow update donations"
--   ON donations
--   FOR UPDATE
--   TO anon, authenticated
--   USING (true)
--   WITH CHECK (true);

-- CREATE POLICY "Allow delete donations"
--   ON donations
--   FOR DELETE
--   TO anon, authenticated
--   USING (true); 