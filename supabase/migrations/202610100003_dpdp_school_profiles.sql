-- LearnPulse for School: DPDP Compliance & School Profile Schema
-- Drops/removes unnecessary adult/college tracking fields; adds child-safe fields.

alter table public.profiles 
  add column if not exists grade smallint default 6,
  add column if not exists language text default 'en',
  add column if not exists parent_email text;

-- Drop college and phone fields to prevent storing unnecessary personal data of children
alter table public.profiles 
  drop column if exists college_name,
  drop column if exists phone;

-- Updated bootstrap profile trigger ensuring data minimization
create or replace function public.bootstrap_profile() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles(id, email, full_name, grade, language, parent_email)
  values(
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', 'Student'),
    coalesce((new.raw_user_meta_data->>'grade')::smallint, 6),
    coalesce(new.raw_user_meta_data->>'language', 'en'),
    new.raw_user_meta_data->>'parent_email'
  )
  on conflict(id) do update set
    grade = coalesce(excluded.grade, public.profiles.grade),
    language = coalesce(excluded.language, public.profiles.language),
    parent_email = coalesce(excluded.parent_email, public.profiles.parent_email);
  return new;
end;
$$;
