/*
# Create hotel enquiry tables

1. New Tables
- `booking_enquiries` stores guest booking requests submitted through the hotel website.
  - `id` unique request identifier.
  - `guest_name`, `phone_number` visitor contact details.
  - `check_in`, `check_out` requested stay dates.
  - `adults`, `children` requested guest counts.
  - `room_preference` optional room note.
  - `message` optional additional request.
  - `created_at` submission timestamp.
- `restaurant_enquiries` stores restaurant information requests submitted through the website.
  - `id` unique request identifier.
  - `guest_name`, `phone_number` visitor contact details.
  - `message` optional dining request.
  - `created_at` submission timestamp.

2. Security
- Row level security is enabled on both tables.
- Anonymous and authenticated visitors may submit new enquiries only.
- Anonymous and authenticated visitors cannot read, update, or delete enquiries.
- The server-side application role may insert and read records for hotel operations.
- Grants expose only the minimum insert access to the public website.

3. Important Notes
- This is a no-sign-in, single-hotel website, so no user ownership column is needed.
- Booking availability and confirmation remain a direct conversation with the hotel.
- The tables are created idempotently so this migration can be safely replayed.
*/

CREATE TABLE IF NOT EXISTS public.booking_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  phone_number text NOT NULL,
  check_in date NOT NULL,
  check_out date NOT NULL,
  adults integer NOT NULL,
  children integer NOT NULL DEFAULT 0,
  room_preference text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.restaurant_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  phone_number text NOT NULL,
  message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.booking_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.booking_enquiries TO anon, authenticated, service_role;
GRANT INSERT ON public.restaurant_enquiries TO anon, authenticated, service_role;
GRANT SELECT ON public.booking_enquiries TO service_role;
GRANT SELECT ON public.restaurant_enquiries TO service_role;

DROP POLICY IF EXISTS "Public can submit booking enquiries" ON public.booking_enquiries;
CREATE POLICY "Public can submit booking enquiries"
  ON public.booking_enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read booking enquiries" ON public.booking_enquiries;
CREATE POLICY "Public cannot read booking enquiries"
  ON public.booking_enquiries FOR SELECT
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Public cannot update booking enquiries" ON public.booking_enquiries;
CREATE POLICY "Public cannot update booking enquiries"
  ON public.booking_enquiries FOR UPDATE
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete booking enquiries" ON public.booking_enquiries;
CREATE POLICY "Public cannot delete booking enquiries"
  ON public.booking_enquiries FOR DELETE
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Public can submit restaurant enquiries" ON public.restaurant_enquiries;
CREATE POLICY "Public can submit restaurant enquiries"
  ON public.restaurant_enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read restaurant enquiries" ON public.restaurant_enquiries;
CREATE POLICY "Public cannot read restaurant enquiries"
  ON public.restaurant_enquiries FOR SELECT
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Public cannot update restaurant enquiries" ON public.restaurant_enquiries;
CREATE POLICY "Public cannot update restaurant enquiries"
  ON public.restaurant_enquiries FOR UPDATE
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete restaurant enquiries" ON public.restaurant_enquiries;
CREATE POLICY "Public cannot delete restaurant enquiries"
  ON public.restaurant_enquiries FOR DELETE
  TO anon, authenticated
  USING (false);
