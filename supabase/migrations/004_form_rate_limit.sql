-- Rate limiting for public form submissions. Written and read only by the server
-- (service role), so RLS is enabled with no policies: anon and authenticated
-- clients cannot touch it.

CREATE TABLE form_submissions (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_hash     text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_form_submissions_ip_created ON form_submissions (ip_hash, created_at DESC);

ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;
