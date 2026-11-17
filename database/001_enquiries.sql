CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  postcode text NOT NULL,
  service text NOT NULL,
  property text,
  notes text
);

CREATE INDEX IF NOT EXISTS enquiries_created_at
  ON enquiries (created_at DESC);
