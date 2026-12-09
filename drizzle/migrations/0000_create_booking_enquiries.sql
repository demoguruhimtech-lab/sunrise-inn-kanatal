CREATE TABLE public.booking_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  guest_name text NOT NULL CHECK (length(btrim(guest_name)) BETWEEN 1 AND 100),
  phone_number text NOT NULL CHECK (
    phone_number ~ '^[+()0-9 -]{8,20}$'
    AND length(regexp_replace(phone_number, '[^0-9]', '', 'g')) BETWEEN 10 AND 13
  ),
  check_in date NOT NULL,
  check_out date NOT NULL,
  adults integer NOT NULL CHECK (adults >= 1),
  children integer NOT NULL DEFAULT 0 CHECK (children >= 0),
  room_preference text NOT NULL DEFAULT '' CHECK (length(room_preference) <= 120),
  message text NOT NULL DEFAULT '' CHECK (length(message) <= 1000),
  CONSTRAINT booking_enquiries_checkout_after_checkin CHECK (check_out > check_in)
);
GRANT INSERT ON TABLE public.booking_enquiries TO service_role;
ALTER TABLE public.booking_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server may submit booking enquiries"
  ON public.booking_enquiries
  FOR INSERT
  TO service_role
  WITH CHECK (true);