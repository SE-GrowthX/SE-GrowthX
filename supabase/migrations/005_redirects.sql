-- Redirects manager: editable path redirects, applied by the site proxy.

CREATE TABLE redirects (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_path  text NOT NULL UNIQUE CHECK (source_path LIKE '/%'),
  destination  text NOT NULL CHECK (destination LIKE '/%' OR destination LIKE 'https://%'),
  status_code  integer NOT NULL DEFAULT 301 CHECK (status_code IN (301, 302, 307, 308)),
  is_active    boolean NOT NULL DEFAULT true,
  note         text,
  created_by   uuid REFERENCES users ON DELETE SET NULL,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  CHECK (source_path <> destination)
);

CREATE TRIGGER redirects_updated_at
  BEFORE UPDATE ON redirects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

ALTER TABLE redirects ENABLE ROW LEVEL SECURITY;

-- Anyone may read active redirects, because the public site applies them.
CREATE POLICY redirects_public_read ON redirects FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY redirects_admin_all ON redirects FOR ALL
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());
