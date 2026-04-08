-- Fix Infinite Recursion in RLS

-- 1. Create a secure function to fetch roles securely (Bypassing RLS recursion limits)
CREATE OR REPLACE FUNCTION public.get_auth_role()
RETURNS text
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.users WHERE id = auth.uid();
$$;

-- 2. Drop the dangerously recursive policies
DROP POLICY IF EXISTS "Admin full access users" ON public.users;
DROP POLICY IF EXISTS "Admin full access projects" ON public.projects;
DROP POLICY IF EXISTS "Admin full access tasks" ON public.tasks;
DROP POLICY IF EXISTS "Admin full access files" ON public.files;
DROP POLICY IF EXISTS "PM control projects" ON public.projects;
DROP POLICY IF EXISTS "PM control projects INSERT" ON public.projects;

-- 3. Safely recreate Admin and PM controls using the non-recursive function
CREATE POLICY "Admin All Users" ON public.users AS PERMISSIVE FOR ALL USING (public.get_auth_role() = 'admin');
CREATE POLICY "Admin All Projects" ON public.projects AS PERMISSIVE FOR ALL USING (public.get_auth_role() = 'admin');
CREATE POLICY "Admin All Tasks" ON public.tasks AS PERMISSIVE FOR ALL USING (public.get_auth_role() = 'admin');
CREATE POLICY "Admin All Files" ON public.files AS PERMISSIVE FOR ALL USING (public.get_auth_role() = 'admin');

CREATE POLICY "PM Project Update" ON public.projects FOR UPDATE USING (manager_id = auth.uid() OR public.get_auth_role() = 'admin');
CREATE POLICY "PM Project Insert" ON public.projects FOR INSERT WITH CHECK (public.get_auth_role() IN ('admin', 'project_manager'));
