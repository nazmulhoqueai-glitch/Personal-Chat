-- Fix the database constraint issue
-- Run these SQL queries in order in your Supabase SQL Editor

-- Step 1: First, update existing messages to use new names
UPDATE messages SET sender_name = 'Rasel' WHERE sender_name = 'You';
UPDATE messages SET sender_name = 'Sabrin' WHERE sender_name = 'Girlfriend';

-- Step 2: Now drop the old constraint
ALTER TABLE messages DROP CONSTRAINT IF EXISTS messages_sender_name_check;

-- Step 3: Add the new constraint with updated names
ALTER TABLE messages ADD CONSTRAINT messages_sender_name_check 
CHECK (sender_name IN ('Rasel', 'Sabrin'));

-- Step 4: Verify the update worked
SELECT sender_name, COUNT(*) as count FROM messages GROUP BY sender_name;
