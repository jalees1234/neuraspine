/*
# Create messages table

## Summary
This migration creates a `messages` table to store contact form submissions saved from the website.

## New Tables

### `messages`
Stores all instant messages submitted through the contact form.

Columns:
- `id` (uuid, primary key) — auto-generated unique identifier
- `name` (text, not null) — visitor name
- `email` (text, not null) — visitor email address
- `phone` (text, nullable) — visitor phone number
- `treatment` (text, nullable) — selected treatment / inquiry topic
- `message` (text, not null) — visitor message body
- `status` (text, default 'new') — message status
- `created_at` (timestamptz) — submission timestamp

## Security

- RLS enabled on `messages`.
- Anonymous users can insert messages and read message rows.
*/

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  treatment text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_messages" ON messages;
CREATE POLICY "anon_select_messages" ON messages FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_messages" ON messages;
CREATE POLICY "anon_insert_messages" ON messages FOR INSERT
TO anon, authenticated WITH CHECK (true);
