-- 1. Create users table linked to auth.users if it doesn't exist
create table if not exists public.users (
  id uuid references auth.users not null primary key,
  name text not null,
  role text not null check (role in ('Admin', 'Project Manager', 'Engineer', 'Worker')),
  email text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable RLS
alter table public.users enable row level security;

-- 3. Policies for users
create policy "Allow read access to all users" on public.users for select using (true);
create policy "Allow users to update themselves" on public.users for update using (auth.uid() = id);

-- 4. Auto insert user profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, name, role, email)
  values (
    new.id, 
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), 
    coalesce(new.raw_user_meta_data->>'role', 'Project Manager'), 
    new.email
  );
  return new;
end;
$$ language plpgsql security definer;

-- 5. Trigger to execute the function after insert
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
