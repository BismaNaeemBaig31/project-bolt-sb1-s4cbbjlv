-- Temporary Fix: Disable RLS on donations table
-- Run this in your Supabase SQL Editor

-- Disable RLS on donations table
ALTER TABLE donations DISABLE ROW LEVEL SECURITY;

-- This will allow all operations without any policy restrictions
-- Note: This is a temporary solution for development
-- For production, you should implement proper RLS policies 