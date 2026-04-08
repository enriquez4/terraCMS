-- ⚠️ WARNING: This drops existing tables to ensure a perfectly clean RBAC schema matching the new roles.
DROP TABLE IF EXISTS public.files CASCADE;
DROP TABLE IF EXISTS public.tasks CASCADE;
DROP TABLE IF EXISTS public.projects CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;

-- Core RBAC Schema

CREATE TABLE public.users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  role text CHECK (role IN ('admin', 'project_manager', 'engineer', 'worker')) DEFAULT 'worker',
  full_name text,
  created_at timestamp DEFAULT now()
);

CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  description text,
  manager_id uuid REFERENCES public.users(id),
  status text,
  latitude double precision,
  longitude double precision,
  created_at timestamp DEFAULT now()
);

CREATE TABLE public.tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE,
  title text,
  description text,
  assigned_to uuid REFERENCES public.users(id),
  status text DEFAULT 'pending',
  created_at timestamp DEFAULT now()
);

CREATE TABLE public.files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE,
  uploaded_by uuid REFERENCES public.users(id),
  file_url text,
  created_at timestamp DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.files ENABLE ROW LEVEL SECURITY;

-- Relax general read constraints so UI functions properly, but lock down write actions
CREATE POLICY "Public Users Read" ON public.users FOR SELECT USING (true);
CREATE POLICY "Public Projects Read" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public Tasks Read" ON public.tasks FOR SELECT USING (true);

-- Admin gets full control
CREATE POLICY "Admin full access users" ON public.users FOR ALL USING ((SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');
CREATE POLICY "Admin full access projects" ON public.projects FOR ALL USING ((SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');
CREATE POLICY "Admin full access tasks" ON public.tasks FOR ALL USING ((SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');
CREATE POLICY "Admin full access files" ON public.files FOR ALL USING ((SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');

-- Project Manager Access
CREATE POLICY "PM control projects" ON public.projects FOR UPDATE USING (manager_id = auth.uid() OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');
CREATE POLICY "PM control projects INSERT" ON public.projects FOR INSERT WITH CHECK ((SELECT role FROM public.users WHERE id = auth.uid()) IN ('admin', 'project_manager'));

CREATE POLICY "Worker Task Update" ON public.tasks FOR UPDATE USING (assigned_to = auth.uid());

-- User Sync Trigger pulling Roles from metadata
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email, role, full_name)
  VALUES (
    new.id, 
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'worker'),
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
