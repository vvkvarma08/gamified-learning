-- Migration: 202610100004_roles_activity.sql
-- LearnPulse Roles (Admin, Teacher, Student), Activity Logging, Site Sessions & Heartbeats

-- 1. Update public.profiles with teacher role and audit columns
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles alter column role set default 'student';
alter table public.profiles add constraint profiles_role_check check (role in ('admin', 'teacher', 'student'));

alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists created_at timestamptz not null default now();
alter table public.profiles add column if not exists last_seen_at timestamptz default now();

-- Helper functions for RLS checks
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.is_teacher() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'teacher');
$$;

create or replace function public.is_staff() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role in ('admin', 'teacher'));
$$;

-- 2. Trigger on auth.users insert: create profile row, vvkvarma.cps@gmail.com becomes admin automatically
create or replace function public.bootstrap_profile() returns trigger language plpgsql security definer set search_path=public as $$
declare
  assigned_role text := 'student';
begin
  if lower(trim(new.email)) = 'vvkvarma.cps@gmail.com' then
    assigned_role := 'admin';
  else
    assigned_role := 'student';
  end if;

  insert into public.profiles(
    id,
    email,
    full_name,
    role,
    grade,
    language,
    created_at,
    last_seen_at
  )
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', 'Student'),
    assigned_role,
    coalesce((new.raw_user_meta_data->>'grade')::smallint, 6),
    'en',
    now(),
    now()
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
    role = case
      when lower(trim(excluded.email)) = 'vvkvarma.cps@gmail.com' then 'admin'
      else public.profiles.role
    end,
    last_seen_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.bootstrap_profile();

-- 3. Block unauthorized role updates (Prevent anyone from changing their own role or non-admins changing roles)
create or replace function public.prevent_self_role_change() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if tg_op = 'UPDATE' and old.role is distinct from new.role then
    -- Must be authenticated admin
    if not public.is_admin() then
      raise exception 'Only administrators are authorized to update user roles';
    end if;
    -- Admin cannot change their own role
    if old.id = auth.uid() then
      raise exception 'Administrators cannot change their own role';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists prevent_profile_role_escalation on public.profiles;
create trigger prevent_profile_role_escalation
  before update on public.profiles
  for each row execute procedure public.prevent_self_role_change();

-- 4. New table: activity_log
create table if not exists public.activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'teacher', 'student')),
  event_type text not null check (event_type in (
    'login', 'logout', 'page_view', 'module_open', 'video_click',
    'notes_read', 'game_played', 'quiz_attempt', 'quiz_passed', 'role_changed'
  )),
  course_id text,
  module_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 5. New table: site_sessions (active heartbeat tracking)
create table if not exists public.site_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  started_at timestamptz not null default now(),
  last_heartbeat_at timestamptz not null default now(),
  ended_at timestamptz,
  active_seconds int not null default 0
);

-- 6. New table: role_changes (audit trail)
create table if not exists public.role_changes (
  id uuid primary key default gen_random_uuid(),
  changed_by uuid references auth.users(id) on delete set null,
  target_user_id uuid not null references auth.users(id) on delete cascade,
  old_role text not null check (old_role in ('admin', 'teacher', 'student')),
  new_role text not null check (new_role in ('admin', 'teacher', 'student')),
  created_at timestamptz not null default now()
);

-- Enable RLS on new tables
alter table public.activity_log enable row level security;
alter table public.site_sessions enable row level security;
alter table public.role_changes enable row level security;

-- 7. Row Level Security Policies
-- PROFILES:
-- Admin: read all profiles, update profiles.role (except own)
-- Teacher: read ONLY profiles where role = 'student'
-- Student: read and update own profile
drop policy if exists "profile owner read" on public.profiles;
drop policy if exists "profile owner update" on public.profiles;
drop policy if exists "profile owner insert" on public.profiles;

create policy "profiles_select_policy" on public.profiles
  for select to authenticated
  using (
    id = auth.uid()
    or public.is_admin()
    or (public.is_teacher() and role = 'student')
  );

create policy "profiles_update_policy" on public.profiles
  for update to authenticated
  using (
    id = auth.uid() or public.is_admin()
  )
  with check (
    id = auth.uid() or public.is_admin()
  );

create policy "profiles_insert_policy" on public.profiles
  for insert to authenticated
  with check (id = auth.uid() or public.is_admin());

-- ACTIVITY LOG:
create policy "activity_log_select" on public.activity_log
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_admin()
    or (public.is_teacher() and exists (
      select 1 from public.profiles p where p.id = activity_log.user_id and p.role = 'student'
    ))
  );

create policy "activity_log_insert" on public.activity_log
  for insert to authenticated
  with check (user_id = auth.uid() or public.is_admin());

-- SITE SESSIONS:
create policy "site_sessions_select" on public.site_sessions
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_admin()
    or (public.is_teacher() and exists (
      select 1 from public.profiles p where p.id = site_sessions.user_id and p.role = 'student'
    ))
  );

create policy "site_sessions_all_own" on public.site_sessions
  for all to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

-- ROLE CHANGES:
create policy "role_changes_select" on public.role_changes
  for select to authenticated
  using (public.is_admin());

create policy "role_changes_insert" on public.role_changes
  for insert to authenticated
  with check (public.is_admin());

-- QUIZ ATTEMPTS:
drop policy if exists "user rows owner" on public.quiz_attempts;
create policy "quiz_attempts_select" on public.quiz_attempts
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_admin()
    or (public.is_teacher() and exists (
      select 1 from public.profiles p where p.id = quiz_attempts.user_id and p.role = 'student'
    ))
  );

create policy "quiz_attempts_insert_own" on public.quiz_attempts
  for insert to authenticated
  with check (user_id = auth.uid() or public.is_admin());

-- LEARNING PROGRESS:
drop policy if exists "user rows owner" on public.learning_progress;
create policy "learning_progress_select" on public.learning_progress
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_admin()
    or (public.is_teacher() and exists (
      select 1 from public.profiles p where p.id = learning_progress.user_id and p.role = 'student'
    ))
  );

create policy "learning_progress_all_own" on public.learning_progress
  for all to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());
