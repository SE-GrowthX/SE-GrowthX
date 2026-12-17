-- SE GrowthX — Row Level Security Policies
-- All tables have RLS enabled. Access is based on user role and team.

-- ============================================================
-- HELPER FUNCTIONS
-- ============================================================

CREATE OR REPLACE FUNCTION auth_user_id()
RETURNS uuid AS $$
  SELECT auth.uid()
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION auth_user_role()
RETURNS user_role AS $$
  SELECT role FROM users WHERE id = auth.uid()
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION auth_user_team()
RETURNS team_name AS $$
  SELECT team FROM users WHERE id = auth.uid()
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean AS $$
  SELECT auth_user_role() = 'admin'
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION is_editor_or_above()
RETURNS boolean AS $$
  SELECT auth_user_role() IN ('admin', 'editor')
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- ============================================================
-- ENABLE RLS ON ALL TABLES
-- ============================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_versions ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- USERS
-- ============================================================

-- Admin: full CRUD
CREATE POLICY users_admin_all ON users FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- Others: read own row
CREATE POLICY users_read_self ON users FOR SELECT
  USING (id = auth_user_id());

-- ============================================================
-- TEAM MEMBERS
-- ============================================================

-- Public read for published/visible members (anon + authenticated)
CREATE POLICY team_members_public_read ON team_members FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- Admin/Editor: full CRUD
CREATE POLICY team_members_editor_all ON team_members FOR ALL
  USING (is_editor_or_above()) WITH CHECK (is_editor_or_above());

-- Team Lead: CRUD own team
CREATE POLICY team_members_lead_own ON team_members FOR ALL
  USING (auth_user_role() = 'team_lead' AND team = auth_user_team())
  WITH CHECK (auth_user_role() = 'team_lead' AND team = auth_user_team());

-- ============================================================
-- SERVICES
-- ============================================================

-- Public read for published services
CREATE POLICY services_public_read ON services FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Admin/Editor: full CRUD
CREATE POLICY services_editor_all ON services FOR ALL
  USING (is_editor_or_above()) WITH CHECK (is_editor_or_above());

-- Team Lead/Sales: read all (including drafts)
CREATE POLICY services_staff_read ON services FOR SELECT
  USING (auth_user_role() IN ('team_lead', 'sales'));

-- ============================================================
-- CASE STUDIES
-- ============================================================

-- Public read for published
CREATE POLICY case_studies_public_read ON case_studies FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Admin/Editor: full CRUD
CREATE POLICY case_studies_editor_all ON case_studies FOR ALL
  USING (is_editor_or_above()) WITH CHECK (is_editor_or_above());

-- Team Lead: CRUD own team
CREATE POLICY case_studies_lead_own ON case_studies FOR ALL
  USING (auth_user_role() = 'team_lead' AND team = auth_user_team())
  WITH CHECK (auth_user_role() = 'team_lead' AND team = auth_user_team());

-- Sales: read all
CREATE POLICY case_studies_sales_read ON case_studies FOR SELECT
  USING (auth_user_role() = 'sales');

-- ============================================================
-- PRODUCTS
-- ============================================================

-- Public read for published
CREATE POLICY products_public_read ON products FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Admin/Editor: full CRUD
CREATE POLICY products_editor_all ON products FOR ALL
  USING (is_editor_or_above()) WITH CHECK (is_editor_or_above());

-- Team Lead/Sales: read all
CREATE POLICY products_staff_read ON products FOR SELECT
  USING (auth_user_role() IN ('team_lead', 'sales'));

-- ============================================================
-- TESTIMONIALS
-- ============================================================

-- Public read for visible
CREATE POLICY testimonials_public_read ON testimonials FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- Admin/Editor: full CRUD
CREATE POLICY testimonials_editor_all ON testimonials FOR ALL
  USING (is_editor_or_above()) WITH CHECK (is_editor_or_above());

-- Team Lead/Sales: read all
CREATE POLICY testimonials_staff_read ON testimonials FOR SELECT
  USING (auth_user_role() IN ('team_lead', 'sales'));

-- ============================================================
-- LEADS
-- ============================================================

-- Admin: full CRUD
CREATE POLICY leads_admin_all ON leads FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- Editor: read all
CREATE POLICY leads_editor_read ON leads FOR SELECT
  USING (auth_user_role() = 'editor');

-- Team Lead: own team only
CREATE POLICY leads_lead_own ON leads FOR SELECT
  USING (auth_user_role() = 'team_lead' AND team = auth_user_team());

CREATE POLICY leads_lead_update ON leads FOR UPDATE
  USING (auth_user_role() = 'team_lead' AND team = auth_user_team())
  WITH CHECK (auth_user_role() = 'team_lead' AND team = auth_user_team());

-- Sales: own team only
CREATE POLICY leads_sales_own ON leads FOR SELECT
  USING (auth_user_role() = 'sales' AND team = auth_user_team());

CREATE POLICY leads_sales_update ON leads FOR UPDATE
  USING (auth_user_role() = 'sales' AND team = auth_user_team())
  WITH CHECK (auth_user_role() = 'sales' AND team = auth_user_team());

-- Anon: insert only (form submissions)
CREATE POLICY leads_anon_insert ON leads FOR INSERT
  TO anon
  WITH CHECK (true);

-- ============================================================
-- LEAD NOTES
-- ============================================================

-- Admin: full CRUD
CREATE POLICY lead_notes_admin_all ON lead_notes FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- Editor: read all
CREATE POLICY lead_notes_editor_read ON lead_notes FOR SELECT
  USING (auth_user_role() = 'editor');

-- Team Lead: own team's leads
CREATE POLICY lead_notes_lead_own ON lead_notes FOR ALL
  USING (
    auth_user_role() = 'team_lead'
    AND lead_id IN (SELECT id FROM leads WHERE team = auth_user_team())
  )
  WITH CHECK (
    auth_user_role() = 'team_lead'
    AND lead_id IN (SELECT id FROM leads WHERE team = auth_user_team())
  );

-- Sales: own team's leads
CREATE POLICY lead_notes_sales_own ON lead_notes FOR ALL
  USING (
    auth_user_role() = 'sales'
    AND lead_id IN (SELECT id FROM leads WHERE team = auth_user_team())
  )
  WITH CHECK (
    auth_user_role() = 'sales'
    AND lead_id IN (SELECT id FROM leads WHERE team = auth_user_team())
  );

-- ============================================================
-- SITE SETTINGS
-- ============================================================

-- Admin: full CRUD
CREATE POLICY site_settings_admin_all ON site_settings FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- Editor: read only
CREATE POLICY site_settings_editor_read ON site_settings FOR SELECT
  USING (auth_user_role() = 'editor');

-- ============================================================
-- MEDIA
-- ============================================================

-- Public read (images served publicly)
CREATE POLICY media_public_read ON media FOR SELECT
  TO anon, authenticated
  USING (true);

-- Admin/Editor/Team Lead: full CRUD
CREATE POLICY media_staff_all ON media FOR ALL
  USING (auth_user_role() IN ('admin', 'editor', 'team_lead'))
  WITH CHECK (auth_user_role() IN ('admin', 'editor', 'team_lead'));

-- ============================================================
-- ACTIVITY LOG
-- ============================================================

-- Admin: read all
CREATE POLICY activity_log_admin_read ON activity_log FOR SELECT
  USING (is_admin());

-- All authenticated: insert (logging their own actions)
CREATE POLICY activity_log_insert ON activity_log FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth_user_id());

-- ============================================================
-- CONTENT VERSIONS
-- ============================================================

-- Admin/Editor: read all, insert
CREATE POLICY content_versions_editor_read ON content_versions FOR SELECT
  USING (is_editor_or_above());

CREATE POLICY content_versions_editor_insert ON content_versions FOR INSERT
  WITH CHECK (is_editor_or_above());

-- Admin: delete (cleanup old versions)
CREATE POLICY content_versions_admin_delete ON content_versions FOR DELETE
  USING (is_admin());
