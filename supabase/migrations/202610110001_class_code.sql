-- LearnPulse for School: Add class_code to profiles (used by onboarding and profile pages)
alter table public.profiles
  add column if not exists class_code text;
