-- Admin dashboard support: alt text, testimonial permission, version history, media storage

ALTER TABLE case_studies ADD COLUMN cover_image_alt text;
ALTER TABLE team_members ADD COLUMN avatar_alt text;
ALTER TABLE testimonials ADD COLUMN has_written_permission boolean NOT NULL DEFAULT false;

CREATE OR REPLACE FUNCTION set_case_study_published_at()
RETURNS trigger AS $$
BEGIN
  IF NEW.is_published AND NEW.published_at IS NULL THEN
    NEW.published_at = now();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER case_studies_published_at
  BEFORE INSERT OR UPDATE ON case_studies
  FOR EACH ROW EXECUTE FUNCTION set_case_study_published_at();

-- Keeps the last 5 versions of each service, case study and product.
CREATE OR REPLACE FUNCTION snapshot_content_version()
RETURNS trigger AS $$
BEGIN
  INSERT INTO content_versions (entity_type, entity_id, version_data, created_by)
  VALUES (TG_TABLE_NAME, OLD.id, to_jsonb(OLD), auth.uid());

  DELETE FROM content_versions
  WHERE entity_type = TG_TABLE_NAME
    AND entity_id = OLD.id
    AND id NOT IN (
      SELECT id FROM content_versions
      WHERE entity_type = TG_TABLE_NAME AND entity_id = OLD.id
      ORDER BY created_at DESC
      LIMIT 5
    );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER services_version AFTER UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION snapshot_content_version();
CREATE TRIGGER case_studies_version AFTER UPDATE ON case_studies
  FOR EACH ROW EXECUTE FUNCTION snapshot_content_version();
CREATE TRIGGER products_version AFTER UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION snapshot_content_version();

-- Public media bucket. Staff upload; nobody deletes from the app.
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY media_objects_public_read ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'media');

CREATE POLICY media_objects_staff_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'media'
    AND auth_user_role() IN ('admin', 'editor', 'team_lead')
  );
