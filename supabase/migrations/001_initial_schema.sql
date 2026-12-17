-- SE GrowthX — Initial Database Schema
-- Run in Supabase SQL Editor or via supabase db push

-- ============================================================
-- ENUMS
-- ============================================================

CREATE TYPE user_role AS ENUM ('admin', 'editor', 'team_lead', 'sales');
CREATE TYPE team_name AS ENUM ('software_ai', 'design', 'video', 'marketing');
CREATE TYPE service_group AS ENUM ('software_ai', 'creative');
CREATE TYPE product_status AS ENUM ('live', 'beta', 'coming_soon');
CREATE TYPE service_need_type AS ENUM ('ai_chatbot', 'automation', 'web_saas', 'design', 'video', 'marketing', 'other');
CREATE TYPE budget_range AS ENUM ('under_2k', '2k_5k', '5k_15k', '15k_plus', 'not_sure');
CREATE TYPE lead_status AS ENUM ('new', 'contacted', 'call_booked', 'proposal', 'won', 'lost');

-- ============================================================
-- TABLES
-- ============================================================

-- Dashboard users (extends Supabase Auth)
CREATE TABLE users (
  id          uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email       text NOT NULL UNIQUE,
  full_name   text NOT NULL,
  role        user_role NOT NULL DEFAULT 'sales',
  team        team_name,
  avatar_url  text,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Public-facing team members
CREATE TABLE team_members (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  role          text NOT NULL,
  bio           text,
  team          team_name NOT NULL,
  avatar_url    text,
  linkedin_url  text,
  display_order integer NOT NULL DEFAULT 0,
  is_visible    boolean NOT NULL DEFAULT true,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- Services (software/AI and creative)
CREATE TABLE services (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             text NOT NULL UNIQUE,
  title            text NOT NULL,
  description      text,
  "group"          service_group NOT NULL,
  icon             text,
  features         jsonb DEFAULT '[]'::jsonb,
  deliverables     jsonb DEFAULT '[]'::jsonb,
  use_cases        jsonb DEFAULT '[]'::jsonb,
  process          jsonb DEFAULT '[]'::jsonb,
  tech_stack       jsonb DEFAULT '[]'::jsonb,
  starting_price   text,
  faq              jsonb DEFAULT '[]'::jsonb,
  display_order    integer NOT NULL DEFAULT 0,
  meta_title       text,
  meta_description text,
  og_image_url     text,
  is_published     boolean NOT NULL DEFAULT false,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);

-- Testimonials (real only, with written permission)
CREATE TABLE testimonials (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name   text NOT NULL,
  author_title  text NOT NULL,
  company       text NOT NULL,
  avatar_url    text,
  quote         text NOT NULL,
  rating        integer CHECK (rating BETWEEN 1 AND 5),
  display_pages text[] DEFAULT '{}',
  is_visible    boolean NOT NULL DEFAULT true,
  display_order integer NOT NULL DEFAULT 0,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- Case studies / portfolio
CREATE TABLE case_studies (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             text NOT NULL UNIQUE,
  title            text NOT NULL,
  client_name      text,
  industry         text,
  team             team_name NOT NULL,
  service_ids      uuid[] DEFAULT '{}',
  is_demo          boolean NOT NULL DEFAULT false,
  challenge        text,
  solution         text,
  tech_stack       jsonb DEFAULT '[]'::jsonb,
  results          jsonb DEFAULT '[]'::jsonb,
  testimonial_id   uuid REFERENCES testimonials ON DELETE SET NULL,
  cover_image_url  text,
  gallery          jsonb DEFAULT '[]'::jsonb,
  featured         boolean NOT NULL DEFAULT false,
  display_order    integer NOT NULL DEFAULT 0,
  meta_title       text,
  meta_description text,
  og_image_url     text,
  is_published     boolean NOT NULL DEFAULT false,
  published_at     timestamptz,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);

-- Products
CREATE TABLE products (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             text NOT NULL UNIQUE,
  title            text NOT NULL,
  description      text,
  status           product_status NOT NULL DEFAULT 'coming_soon',
  price            text,
  demo_url         text,
  screenshots      jsonb DEFAULT '[]'::jsonb,
  features         jsonb DEFAULT '[]'::jsonb,
  display_order    integer NOT NULL DEFAULT 0,
  meta_title       text,
  meta_description text,
  og_image_url     text,
  is_published     boolean NOT NULL DEFAULT false,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);

-- Leads (from query form)
CREATE TABLE leads (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name     text NOT NULL,
  email         text NOT NULL,
  company       text,
  website       text,
  service_need  service_need_type NOT NULL,
  budget_range  budget_range,
  details       text NOT NULL,
  team          team_name NOT NULL,
  status        lead_status NOT NULL DEFAULT 'new',
  assigned_to   uuid REFERENCES users ON DELETE SET NULL,
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  landing_page  text,
  referrer      text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- Lead notes
CREATE TABLE lead_notes (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id     uuid NOT NULL REFERENCES leads ON DELETE CASCADE,
  author_id   uuid NOT NULL REFERENCES users ON DELETE CASCADE,
  content     text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Site settings (key-value)
CREATE TABLE site_settings (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key         text NOT NULL UNIQUE,
  value       text,
  updated_by  uuid REFERENCES users ON DELETE SET NULL,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Media library
CREATE TABLE media (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url         text NOT NULL,
  filename    text NOT NULL,
  alt_text    text NOT NULL,
  mime_type   text NOT NULL,
  width       integer,
  height      integer,
  size_bytes  integer,
  uploaded_by uuid REFERENCES users ON DELETE SET NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Activity log (audit trail)
CREATE TABLE activity_log (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES users ON DELETE CASCADE,
  action      text NOT NULL,
  entity_type text NOT NULL,
  entity_id   uuid,
  details     jsonb,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Content versions (rollback support)
CREATE TABLE content_versions (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type  text NOT NULL,
  entity_id    uuid NOT NULL,
  version_data jsonb NOT NULL,
  created_by   uuid REFERENCES users ON DELETE SET NULL,
  created_at   timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_case_studies_team ON case_studies (team);
CREATE INDEX idx_case_studies_slug ON case_studies (slug);
CREATE INDEX idx_case_studies_featured ON case_studies (featured) WHERE featured = true;
CREATE INDEX idx_case_studies_published ON case_studies (is_published) WHERE is_published = true;

CREATE INDEX idx_services_slug ON services (slug);
CREATE INDEX idx_services_group ON services ("group");
CREATE INDEX idx_services_published ON services (is_published) WHERE is_published = true;

CREATE INDEX idx_products_slug ON products (slug);
CREATE INDEX idx_products_status ON products (status);
CREATE INDEX idx_products_published ON products (is_published) WHERE is_published = true;

CREATE INDEX idx_leads_team ON leads (team);
CREATE INDEX idx_leads_status ON leads (status);
CREATE INDEX idx_leads_created ON leads (created_at DESC);
CREATE INDEX idx_leads_assigned ON leads (assigned_to);

CREATE INDEX idx_lead_notes_lead ON lead_notes (lead_id);

CREATE INDEX idx_testimonials_visible ON testimonials (is_visible) WHERE is_visible = true;

CREATE INDEX idx_team_members_team ON team_members (team);
CREATE INDEX idx_team_members_visible ON team_members (is_visible) WHERE is_visible = true;

CREATE INDEX idx_activity_log_user ON activity_log (user_id);
CREATE INDEX idx_activity_log_entity ON activity_log (entity_type, entity_id);
CREATE INDEX idx_activity_log_created ON activity_log (created_at DESC);

CREATE INDEX idx_content_versions_entity ON content_versions (entity_type, entity_id);

CREATE INDEX idx_media_uploaded ON media (created_at DESC);

-- ============================================================
-- TRIGGERS: auto-update updated_at
-- ============================================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON team_members FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON services FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON testimonials FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON case_studies FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON leads FOR EACH ROW EXECUTE FUNCTION update_updated_at();
