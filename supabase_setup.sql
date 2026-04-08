-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Users Table (extends Supabase auth.users)
create table public.users (
  id uuid references auth.users not null primary key,
  name text not null,
  role text not null check (role in ('Admin', 'Project Manager', 'Engineer', 'Worker')),
  email text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Projects Table
create table public.projects (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  status text not null check (status in ('Planning', 'Active', 'On Hold', 'Completed')),
  latitude numeric(10, 6) not null,
  longitude numeric(10, 6) not null,
  start_date date not null,
  end_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Tasks Table
create table public.tasks (
  id uuid default uuid_generate_v4() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  title text not null,
  status text not null check (status in ('To Do', 'In Progress', 'Done')),
  assigned_to uuid references public.users(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Files Table
create table public.files (
  id uuid default uuid_generate_v4() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  file_url text not null,
  uploaded_by uuid references public.users(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Notifications Table
create table public.notifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  message text not null,
  read_status boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.users enable row level security;
alter table public.projects enable row level security;
alter table public.tasks enable row level security;
alter table public.files enable row level security;
alter table public.notifications enable row level security;

-- Basic Policies (In a real app, these would be more strict based on roles)
-- Users can see all users (or filter if needed)
create policy "Allow read access to all users" on public.users for select using (true);
create policy "Allow users to update themselves" on public.users for update using (auth.uid() = id);

create policy "Allow read access to all projects" on public.projects for select using (true);
create policy "Allow authenticated users to insert projects" on public.projects for insert with check (auth.uid() is not null);
create policy "Allow authenticated to update projects" on public.projects for update using (auth.uid() is not null);

create policy "Allow read access to all tasks" on public.tasks for select using (true);
create policy "Allow authenticated users to insert tasks" on public.tasks for insert with check (auth.uid() is not null);
create policy "Allow authenticated users to update tasks" on public.tasks for update using (auth.uid() is not null);

create policy "Allow read access to all files" on public.files for select using (true);
create policy "Allow authenticated users to insert files" on public.files for insert with check (auth.uid() is not null);

create policy "Users can see their own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users can update their own notifications" on public.notifications for update using (auth.uid() = user_id);

-- Setup trigger to automatically create a user profile when a new user signs up in Supabase Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, name, role, email)
  values (new.id, new.raw_user_meta_data->>'name', coalesce(new.raw_user_meta_data->>'role', 'Worker'), new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Example Seed Data (You would run this AFTER creating at least one user in Supabase Auth and copying their ID)
-- INSERT INTO public.projects (name, description, status, latitude, longitude, start_date, end_date) VALUES 
-- ('Downtown Plaza', 'A large commercial plaza in the city center', 'Active', 40.7128, -74.0060, '2023-01-15', '2024-12-30'),
-- ('Riverside Apartments', 'Residential complex with 200 units', 'Planning', 40.7328, -73.9960, '2024-05-01', '2026-05-01');
