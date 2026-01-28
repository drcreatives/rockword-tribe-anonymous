-- Migration: Unified Multi-Stage Feedback Form
-- Date: 2025-01-28
-- Description: Add appreciation, constructive_feedback, encouragement fields;
--              migrate message -> appreciation; remove feedback_type

-- Step 1: Add new columns
ALTER TABLE submissions
ADD COLUMN appreciation TEXT,
ADD COLUMN constructive_feedback TEXT,
ADD COLUMN encouragement TEXT;

-- Step 2: Migrate existing data - copy message values to appreciation
UPDATE submissions
SET appreciation = message
WHERE message IS NOT NULL;

-- Step 3: Make appreciation NOT NULL (all submissions should have it after migration)
ALTER TABLE submissions
ALTER COLUMN appreciation SET NOT NULL;

-- Step 4: Add check constraint - encouragement required if constructive_feedback exists
ALTER TABLE submissions
ADD CONSTRAINT encouragement_required_with_constructive CHECK (
  constructive_feedback IS NULL OR encouragement IS NOT NULL
);

-- Step 5: Drop old columns
ALTER TABLE submissions
DROP COLUMN feedback_type,
DROP COLUMN message;

-- Step 6: Add index on new fields for query performance
CREATE INDEX idx_submissions_appreciation ON submissions(appreciation);
CREATE INDEX idx_submissions_has_constructive ON submissions(id) 
WHERE constructive_feedback IS NOT NULL;
