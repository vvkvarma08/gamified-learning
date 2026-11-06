-- LearnPulse for School: Game time tracking with 20 min daily limit
create table if not exists public.game_time (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  seconds_used integer not null default 0,
  extra_seconds integer not null default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (user_id, day)
);

alter table public.game_time enable row level security;

create policy "Users can view their own game time"
  on public.game_time for select
  using (auth.uid() = user_id);

create policy "Users can insert their own game time"
  on public.game_time for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own game time"
  on public.game_time for update
  using (auth.uid() = user_id);
