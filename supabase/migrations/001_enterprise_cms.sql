-- Macklemore Solutions Enterprise CMS & Conversion Pipeline Migration
-- Applied to Supabase project gzgvprwyzjozxcypuede (macklemore-solutions-backend)

-- 1. Products Catalogue (CMS-managed product templates & governance toggles)
CREATE TABLE IF NOT EXISTS public.products (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  tagline TEXT NOT NULL,
  short_description TEXT NOT NULL,
  menu_description TEXT NOT NULL,
  image TEXT NOT NULL,
  image_alt TEXT NOT NULL,
  illustration TEXT NOT NULL DEFAULT '',
  illustration_alt TEXT NOT NULL DEFAULT '',
  screenshot_url TEXT,
  brochure_url TEXT,
  video_url TEXT,
  icon_name TEXT NOT NULL DEFAULT 'layers',
  delivery_model TEXT NOT NULL DEFAULT 'Proprietary Platform',
  availability_status TEXT NOT NULL DEFAULT 'live'
    CHECK (availability_status IN ('live', 'partner', 'early_access', 'waitlist')),
  is_featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 100,
  target_buyers JSONB NOT NULL DEFAULT '[]'::jsonb,
  business_problem JSONB NOT NULL DEFAULT '{}'::jsonb,
  value_delivered JSONB NOT NULL DEFAULT '{}'::jsonb,
  capabilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  use_cases JSONB NOT NULL DEFAULT '[]'::jsonb,
  integrations JSONB NOT NULL DEFAULT '[]'::jsonb,
  deployment_and_security JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_solutions JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_industries JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Structured Demo & Information Requests (CRM-ready lead routing)
CREATE TABLE IF NOT EXISTS public.demo_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  country TEXT NOT NULL,
  industry TEXT NOT NULL,
  product_slug TEXT,
  product_name TEXT,
  solution_slug TEXT,
  intent TEXT NOT NULL DEFAULT 'demo'
    CHECK (intent IN ('demo', 'info', 'waitlist')),
  phone TEXT,
  requirements TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  status TEXT NOT NULL DEFAULT 'New'
    CHECK (status IN ('New', 'Contacted', 'Qualified', 'Scheduled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Global Site Settings (e.g., scheduling calendar URL)
CREATE TABLE IF NOT EXISTS public.site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Query Performance Indexes
CREATE INDEX IF NOT EXISTS idx_products_sort_order ON public.products (sort_order);
CREATE INDEX IF NOT EXISTS idx_demo_requests_created_at ON public.demo_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_demo_requests_status ON public.demo_requests (status);

-- Explicit Data API Role Grants
GRANT SELECT ON public.products, public.site_settings TO anon, authenticated;
GRANT INSERT ON public.demo_requests TO anon, authenticated;
GRANT ALL ON public.products, public.demo_requests, public.site_settings TO authenticated;

-- Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Policies for public.products
DROP POLICY IF EXISTS "Public read products" ON public.products;
CREATE POLICY "Public read products"
  ON public.products FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated manage products" ON public.products;
DROP POLICY IF EXISTS "Authenticated insert products" ON public.products;
CREATE POLICY "Authenticated insert products"
  ON public.products FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated update products" ON public.products;
CREATE POLICY "Authenticated update products"
  ON public.products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated delete products" ON public.products;
CREATE POLICY "Authenticated delete products"
  ON public.products FOR DELETE
  TO authenticated
  USING (true);

-- Policies for public.site_settings
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated manage site_settings" ON public.site_settings;
DROP POLICY IF EXISTS "Authenticated insert site_settings" ON public.site_settings;
CREATE POLICY "Authenticated insert site_settings"
  ON public.site_settings FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated update site_settings" ON public.site_settings;
CREATE POLICY "Authenticated update site_settings"
  ON public.site_settings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated delete site_settings" ON public.site_settings;
CREATE POLICY "Authenticated delete site_settings"
  ON public.site_settings FOR DELETE
  TO authenticated
  USING (true);

-- Policies for public.demo_requests
DROP POLICY IF EXISTS "Public insert demo_requests" ON public.demo_requests;
CREATE POLICY "Public insert demo_requests"
  ON public.demo_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated manage demo_requests" ON public.demo_requests;
DROP POLICY IF EXISTS "Authenticated select demo_requests" ON public.demo_requests;
CREATE POLICY "Authenticated select demo_requests"
  ON public.demo_requests FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated update demo_requests" ON public.demo_requests;
CREATE POLICY "Authenticated update demo_requests"
  ON public.demo_requests FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated delete demo_requests" ON public.demo_requests;
CREATE POLICY "Authenticated delete demo_requests"
  ON public.demo_requests FOR DELETE
  TO authenticated
  USING (true);

-- Seed placeholder for scheduling URL (leave empty until connected)
INSERT INTO public.site_settings (key, value)
VALUES ('scheduling_url', '')
ON CONFLICT (key) DO NOTHING;
