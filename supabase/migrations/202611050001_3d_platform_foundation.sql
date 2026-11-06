-- Migration: 202611050001_3d_platform_foundation.sql
-- 3D AI-Powered Gamified Learning Platform: Classes, Assignments, 3D Games, Attempts & RLS

-- 1. Enhance profiles with teacher approval status
alter table public.profiles
  add column if not exists teacher_status text not null default 'none'
  check (teacher_status in ('none', 'pending', 'approved', 'rejected'));

-- Update any existing teachers to approved
update public.profiles set teacher_status = 'approved' where role = 'teacher';

-- 2. Classes Table
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  grade smallint not null default 6,
  section text not null default 'A',
  code text unique not null default substring(md5(random()::text), 1, 6),
  created_at timestamptz not null default now()
);

-- 3. Class Teachers (Assigning teachers to classes)
create table if not exists public.class_teachers (
  class_id uuid not null references public.classes(id) on delete cascade,
  teacher_id uuid not null references auth.users(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (class_id, teacher_id)
);

-- 4. Class Students (Assigning students to classes)
create table if not exists public.class_students (
  class_id uuid not null references public.classes(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

-- 5. 3D Educational Games Catalog
create table if not exists public.games (
  id text primary key,
  subject_key text not null check (subject_key in ('maths', 'science', 'english', 'social', 'computers')),
  title text not null,
  description text not null default '',
  game_type text not null,
  default_timer_seconds int not null default 180,
  difficulty_levels jsonb not null default '["easy", "medium", "hard"]'::jsonb,
  stages_count int not null default 3,
  created_at timestamptz not null default now()
);

-- Seed Initial 3D Games
insert into public.games (id, subject_key, title, description, game_type, default_timer_seconds, stages_count)
values
  ('maths-projectile', 'maths', 'Maths 3D Trajectory Quest', 'Physics projectile trajectory calculations to hit equation targets.', 'projectile', 180, 3),
  ('maths-number-escape', 'maths', 'Number Escape 3D', 'Solve mathematical factors, geometry and fraction locks to escape rooms.', 'number_escape', 200, 3),
  ('science-body-explorer', 'science', 'Human Body 3D Explorer', 'Navigate 3D anatomical models, organs, and body bone structures.', 'body_explorer', 240, 3),
  ('science-space-mission', 'science', 'Space Mission 3D Orbit', '3D planetary physics, gravity wells and orbital science missions.', 'space_mission', 210, 3),
  ('english-word-detective', 'english', 'Word Detective 3D', 'Explore 3D rooms to uncover hidden grammatical clues and syntax keys.', 'word_detective', 180, 3),
  ('english-story-adventure', 'english', 'Story Adventure 3D', '3D storybook journey where comprehension choices steer the narrative.', 'story_adventure', 240, 3),
  ('social-civ-builder', 'social', 'Civilization Builder 3D', 'Historical civilization builder managing ancient monuments and civics.', 'civilization_builder', 300, 3),
  ('social-world-explorer', 'social', 'World Explorer 3D Globe', 'Interactive 3D Earth globe discovering latitudes, climates, and continents.', 'world_explorer', 180, 3),
  ('cs-coding-robot', 'computers', 'Coding Robot 3D Arena', 'Program 3D robots with sequences, loops, and conditions across obstacles.', 'coding_robot', 210, 3),
  ('cs-circuit-master', 'computers', 'Circuit Master 3D Lab', 'Interactive 3D electronics breadboard connecting logic gates and circuits.', 'circuit_master', 200, 3)
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  game_type = excluded.game_type;

-- 6. Game Attempts Table (Tracking mechanics, accuracy, timer, stages, score)
create table if not exists public.game_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  game_id text not null references public.games(id) on delete cascade,
  module_id text not null,
  mode text not null default 'challenge' check (mode in ('learning', 'challenge')),
  difficulty text not null default 'medium' check (difficulty in ('easy', 'medium', 'hard')),
  stage_reached int not null default 1,
  max_stages int not null default 3,
  score int not null default 0,
  correct_answers int not null default 0,
  incorrect_answers int not null default 0,
  accuracy_percentage numeric(5,2) not null default 0,
  time_spent_seconds int not null default 0,
  completed boolean not null default false,
  stars_earned int not null default 0 check (stars_earned between 0 and 3),
  created_at timestamptz not null default now()
);

-- 7. Game Assignments Table (Teachers assign games & challenges)
create table if not exists public.game_assignments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references auth.users(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  game_id text not null references public.games(id) on delete cascade,
  module_id text not null,
  mode text not null default 'challenge' check (mode in ('learning', 'challenge')),
  difficulty text not null default 'medium' check (difficulty in ('easy', 'medium', 'hard')),
  challenge_timer_seconds int not null default 180,
  target_score int not null default 100,
  target_accuracy numeric(5,2) not null default 75.0,
  due_date timestamptz,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.classes enable row level security;
alter table public.class_teachers enable row level security;
alter table public.class_students enable row level security;
alter table public.games enable row level security;
alter table public.game_attempts enable row level security;
alter table public.game_assignments enable row level security;

-- 8. Row Level Security Policies

-- GAMES: Read-only for all authenticated users, write for admin
create policy "games_read" on public.games for select to authenticated using (true);
create policy "games_admin" on public.games for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- CLASSES:
-- Admin: all operations
-- Teacher: read classes they teach
-- Student: read classes they are enrolled in
create policy "classes_admin" on public.classes for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "classes_teacher_read" on public.classes for select to authenticated using (
  exists (select 1 from public.class_teachers ct where ct.class_id = id and ct.teacher_id = auth.uid())
);
create policy "classes_student_read" on public.classes for select to authenticated using (
  exists (select 1 from public.class_students cs where cs.class_id = id and cs.student_id = auth.uid())
);

-- CLASS TEACHERS:
create policy "class_teachers_admin" on public.class_teachers for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "class_teachers_read" on public.class_teachers for select to authenticated using (
  teacher_id = auth.uid() or public.is_admin()
);

-- CLASS STUDENTS:
create policy "class_students_admin" on public.class_students for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "class_students_teacher_read" on public.class_students for select to authenticated using (
  exists (select 1 from public.class_teachers ct where ct.class_id = class_students.class_id and ct.teacher_id = auth.uid())
);
create policy "class_students_student_read" on public.class_students for select to authenticated using (
  student_id = auth.uid()
);

-- GAME ATTEMPTS:
-- Student: can read and insert their own attempts
-- Teacher: can read attempts of students in their assigned classes
-- Admin: full access
create policy "game_attempts_student_all" on public.game_attempts for all to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

create policy "game_attempts_teacher_read" on public.game_attempts for select to authenticated
  using (
    public.is_teacher() and exists (
      select 1 from public.class_students cs
      join public.class_teachers ct on ct.class_id = cs.class_id
      where cs.student_id = game_attempts.user_id
        and ct.teacher_id = auth.uid()
    )
  );

-- GAME ASSIGNMENTS:
-- Teacher: manage assignments for their classes
-- Student: view assignments for their enrolled classes
-- Admin: full access
create policy "game_assignments_admin" on public.game_assignments for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "game_assignments_teacher_manage" on public.game_assignments for all to authenticated
  using (
    public.is_teacher() and exists (
      select 1 from public.class_teachers ct where ct.class_id = game_assignments.class_id and ct.teacher_id = auth.uid()
    )
  )
  with check (
    public.is_teacher() and exists (
      select 1 from public.class_teachers ct where ct.class_id = game_assignments.class_id and ct.teacher_id = auth.uid()
    )
  );

create policy "game_assignments_student_read" on public.game_assignments for select to authenticated
  using (
    exists (
      select 1 from public.class_students cs where cs.class_id = game_assignments.class_id and cs.student_id = auth.uid()
    )
  );

