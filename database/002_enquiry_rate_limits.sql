CREATE TABLE IF NOT EXISTS enquiry_rate_limits (
  key text PRIMARY KEY,
  window_start bigint NOT NULL,
  attempts integer NOT NULL
);
CREATE INDEX IF NOT EXISTS enquiry_rate_limits_window
  ON enquiry_rate_limits (window_start);
