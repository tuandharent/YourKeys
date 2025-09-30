-- Fix RLS Policy for api_keys table
-- Run this script in Supabase SQL Editor

-- First, let's check current RLS status
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'api_keys';

-- Check existing policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'api_keys';

-- Drop existing policy if exists
DROP POLICY IF EXISTS "Allow all operations on api_keys" ON api_keys;

-- Option 1: Create a new policy that allows all operations
CREATE POLICY "Allow all operations on api_keys" ON api_keys
  FOR ALL USING (true) WITH CHECK (true);

-- Option 2: If you want to temporarily disable RLS for development
-- Uncomment the line below:
-- ALTER TABLE api_keys DISABLE ROW LEVEL SECURITY;

-- Verify the policy was created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'api_keys';

-- Test insert (this should work after running the above)
-- INSERT INTO api_keys (name, type, key) VALUES ('Test Key', 'development', 'test-key-123');
