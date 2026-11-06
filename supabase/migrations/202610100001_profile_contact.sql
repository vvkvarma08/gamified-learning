alter table public.profiles add column if not exists college_name text, add column if not exists phone text;

create or replace function public.bootstrap_profile() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles(id, email, full_name, college_name, phone)
  values(
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'college_name',
    new.raw_user_meta_data->>'phone'
  )
  on conflict(id) do update set
    college_name = coalesce(public.profiles.college_name, excluded.college_name),
    phone = coalesce(public.profiles.phone, excluded.phone);
  return new;
end;
$$;
