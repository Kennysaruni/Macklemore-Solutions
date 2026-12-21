-- Enable Row Level Security and explicit Data API policies on existing public content tables
-- Applied to Supabase project gzgvprwyzjozxcypuede (macklemore-solutions-backend)

-- Explicit Data API Role Grants
GRANT SELECT ON public.case_studies, public.eguides, public.playbooks TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.case_studies, public.eguides, public.playbooks TO authenticated;

-- Enable Row Level Security
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.eguides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.playbooks ENABLE ROW LEVEL SECURITY;

-- Policies for public.case_studies
DROP POLICY IF EXISTS "Public read case_studies" ON public.case_studies;
CREATE POLICY "Public read case_studies"
  ON public.case_studies FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated insert case_studies" ON public.case_studies;
CREATE POLICY "Authenticated insert case_studies"
  ON public.case_studies FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated update case_studies" ON public.case_studies;
CREATE POLICY "Authenticated update case_studies"
  ON public.case_studies FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated delete case_studies" ON public.case_studies;
CREATE POLICY "Authenticated delete case_studies"
  ON public.case_studies FOR DELETE
  TO authenticated
  USING (true);

-- Policies for public.eguides
DROP POLICY IF EXISTS "Public read eguides" ON public.eguides;
CREATE POLICY "Public read eguides"
  ON public.eguides FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated insert eguides" ON public.eguides;
CREATE POLICY "Authenticated insert eguides"
  ON public.eguides FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated update eguides" ON public.eguides;
CREATE POLICY "Authenticated update eguides"
  ON public.eguides FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated delete eguides" ON public.eguides;
CREATE POLICY "Authenticated delete eguides"
  ON public.eguides FOR DELETE
  TO authenticated
  USING (true);

-- Policies for public.playbooks
DROP POLICY IF EXISTS "Public read playbooks" ON public.playbooks;
CREATE POLICY "Public read playbooks"
  ON public.playbooks FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated insert playbooks" ON public.playbooks;
CREATE POLICY "Authenticated insert playbooks"
  ON public.playbooks FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated update playbooks" ON public.playbooks;
CREATE POLICY "Authenticated update playbooks"
  ON public.playbooks FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated delete playbooks" ON public.playbooks;
CREATE POLICY "Authenticated delete playbooks"
  ON public.playbooks FOR DELETE
  TO authenticated
  USING (true);
