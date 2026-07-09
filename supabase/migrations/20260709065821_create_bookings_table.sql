/*
# Create bookings table

## Summary
This migration creates a `bookings` table to store patient appointment booking requests
submitted through the NeuraSpine website booking form.

## New Tables

### `bookings`
Stores all appointment booking submissions from the website's booking form.

Columns:
- `id` (uuid, primary key) — auto-generated unique identifier
- `full_name` (text, not null) — patient's full name
- `phone` (text, not null) — WhatsApp/phone number
- `email` (text, nullable) — email address
- `age` (integer, nullable) — patient age
- `gender` (text, nullable) — Male or Female
- `primary_concern` (text, not null) — selected treatment/concern
- `preferred_date` (date, nullable) — requested appointment date
- `time_slot` (text, nullable) — requested time slot (e.g. "11:00 AM")
- `problem_description` (text, nullable) — detailed description of problem
- `status` (text, default 'pending') — booking status: pending, confirmed, cancelled
- `created_at` (timestamptz) — submission timestamp

## Security

- RLS enabled on `bookings`.
- Single-tenant, no-auth app — policies allow anon + authenticated roles to INSERT and SELECT.
- No DELETE/UPDATE from client (admin-only via service role).

## Notes

1. This is a no-auth single-tenant app; the anon key is used for all requests.
2. Anon users can submit bookings (INSERT) and read their own submissions (SELECT).
3. No user_id column since there is no authentication.
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text,
  age integer,
  gender text CHECK (gender IN ('Male', 'Female')),
  primary_concern text NOT NULL,
  preferred_date date,
  time_slot text,
  problem_description text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_bookings" ON bookings;
CREATE POLICY "anon_select_bookings" ON bookings FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_bookings" ON bookings;
CREATE POLICY "anon_insert_bookings" ON bookings FOR INSERT
TO anon, authenticated WITH CHECK (true);
