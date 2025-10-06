-- Update the messages table to allow 'Rasel' and 'Sabrin' as sender names
-- Run this in your Supabase SQL Editor

-- First, drop the existing constraint
ALTER TABLE messages DROP CONSTRAINT IF EXISTS messages_sender_name_check;

-- Add the new constraint with updated names
ALTER TABLE messages ADD CONSTRAINT messages_sender_name_check 
CHECK (sender_name IN ('Rasel', 'Sabrin'));

-- Optional: Update existing messages if you have any
-- UPDATE messages SET sender_name = 'Rasel' WHERE sender_name = 'You';
-- UPDATE messages SET sender_name = 'Sabrin' WHERE sender_name = 'Girlfriend';
