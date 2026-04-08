-- 1. Create or replace the users table mapping securely to auth.users
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text default 'worker',
  created_at timestamp default now()
);

-- Enable RLS
alter table public.users enable row level security;

-- Policies
create policy "Allow read access to all users" on public.users for select using (true);
create policy "Allow users to update own profile" on public.users for update using (auth.uid() = id);

-- 2. Add trigger to auto-insert user
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

-- Bind the trigger
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
