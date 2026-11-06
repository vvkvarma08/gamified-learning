create extension if not exists pgcrypto;
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text, username text unique, avatar_url text, email text,
 learning_goal text check (learning_goal is null or learning_goal in ('Semester preparation','Placement preparation','Interview preparation','Skill development','Personal learning')),
 interested_areas text[] not null default '{}',
 preferred_pace text check (preferred_pace is null or preferred_pace in ('Fast','Balanced','Slow / detailed')),
 current_level text check (current_level is null or current_level in ('Beginner','Intermediate','Advanced')),
 role text not null default 'student' check (role in ('student','admin')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.courses (id uuid primary key default gen_random_uuid(),slug text unique not null,title text not null,description text not null default '',category text not null default 'Core',difficulty text not null default 'Beginner',thumbnail text,created_at timestamptz not null default now());
create table if not exists public.modules (id uuid primary key default gen_random_uuid(),course_id uuid not null references public.courses on delete cascade,slug text not null,title text not null,description text not null default '',order_index int not null default 0,prerequisite_module_id uuid references public.modules,unique(course_id,slug));
create table if not exists public.concepts (id uuid primary key default gen_random_uuid(),module_id uuid not null references public.modules on delete cascade,name text not null,description text not null default '',difficulty text not null default 'Medium',unique(module_id,name));
create table if not exists public.resources (id uuid primary key default gen_random_uuid(),module_id uuid not null references public.modules on delete cascade,concept_id uuid references public.concepts on delete set null,title text not null,url text not null,resource_type text not null default 'video',difficulty text not null default 'Beginner',language text not null default 'English',duration_minutes int,created_at timestamptz not null default now());
create table if not exists public.questions (id uuid primary key default gen_random_uuid(),module_id uuid not null references public.modules on delete cascade,concept_id uuid not null references public.concepts on delete cascade,question text not null,question_type text not null default 'multiple_choice',difficulty text not null default 'Medium',options jsonb not null default '[]',correct_answer jsonb not null,explanation text not null default '',created_at timestamptz not null default now());
create table if not exists public.quiz_attempts (id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,module_id uuid not null references public.modules on delete cascade,score int not null,percentage numeric(5,2) not null,attempt_number int not null default 1,completed_at timestamptz not null default now());
create table if not exists public.question_attempts (id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,question_id uuid not null references public.questions on delete cascade,quiz_attempt_id uuid not null references public.quiz_attempts on delete cascade,selected_answer jsonb,is_correct boolean not null,time_taken int not null default 0,created_at timestamptz not null default now());
create table if not exists public.concept_mastery (id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,concept_id uuid not null references public.concepts on delete cascade,mastery_percentage numeric(5,2) not null default 0,confidence numeric(5,2) not null default 0,attempts int not null default 0,last_assessed_at timestamptz,unique(user_id,concept_id));
create table if not exists public.learning_progress (id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,module_id uuid not null references public.modules on delete cascade,status text not null default 'in_progress' check(status in ('locked','in_progress','mastered')),percentage numeric(5,2) not null default 0,completed_at timestamptz,unique(user_id,module_id));
create table if not exists public.coding_problems (id uuid primary key default gen_random_uuid(),module_id uuid not null references public.modules on delete cascade,concept_id uuid references public.concepts on delete set null,title text not null,description text not null,difficulty text not null default 'Medium',starter_code text not null default '',test_cases jsonb not null default '[]');
create table if not exists public.coding_attempts (id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,coding_problem_id uuid not null references public.coding_problems on delete cascade,code text not null,status text not null default 'submitted',test_cases_passed int not null default 0,execution_time int,created_at timestamptz not null default now());
create table if not exists public.learning_sessions (id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,course_id uuid references public.courses on delete set null,module_id uuid references public.modules on delete set null,duration int not null default 0,activity_type text not null default 'learning',started_at timestamptz not null default now(),ended_at timestamptz);
create table if not exists public.recommendations (id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,concept_id uuid references public.concepts on delete set null,recommendation_type text not null,reason text not null,resource_id uuid references public.resources on delete set null,status text not null default 'pending',created_at timestamptz not null default now());
create table if not exists public.ai_reports (id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,report_type text not null,report_data jsonb not null,generated_at timestamptz not null default now());
create table if not exists public.achievements (id uuid primary key default gen_random_uuid(),name text unique not null,description text not null,icon text not null default 'award');
create table if not exists public.user_achievements (user_id uuid not null references auth.users on delete cascade,achievement_id uuid not null references public.achievements on delete cascade,earned_at timestamptz not null default now(),primary key(user_id,achievement_id));

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin'); $$;
create or replace function public.bootstrap_profile() returns trigger language plpgsql security definer set search_path=public as $$ begin insert into public.profiles(id,email,full_name) values(new.id,new.email,new.raw_user_meta_data->>'full_name') on conflict(id) do nothing; return new; end; $$;
create or replace function public.prevent_self_admin() returns trigger language plpgsql security definer set search_path=public as $$ begin if auth.uid() is not null then new.role := 'student'; end if; return new; end; $$;
drop trigger if exists prevent_profile_role_escalation on public.profiles;
create trigger prevent_profile_role_escalation before insert or update on public.profiles for each row execute procedure public.prevent_self_admin();
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.bootstrap_profile();

alter table public.profiles enable row level security;
alter table public.courses enable row level security; alter table public.modules enable row level security; alter table public.concepts enable row level security; alter table public.resources enable row level security; alter table public.questions enable row level security;
alter table public.quiz_attempts enable row level security; alter table public.question_attempts enable row level security; alter table public.concept_mastery enable row level security; alter table public.learning_progress enable row level security; alter table public.coding_problems enable row level security; alter table public.coding_attempts enable row level security; alter table public.learning_sessions enable row level security; alter table public.recommendations enable row level security; alter table public.ai_reports enable row level security; alter table public.achievements enable row level security; alter table public.user_achievements enable row level security;
create policy "profile owner read" on public.profiles for select to authenticated using(id=auth.uid() or public.is_admin());
create policy "profile owner update" on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid());
create policy "profile owner insert" on public.profiles for insert to authenticated with check(id=auth.uid());
create policy "catalog read authenticated" on public.courses for select to authenticated using(true);
create policy "catalog read authenticated" on public.modules for select to authenticated using(true);
create policy "catalog read authenticated" on public.concepts for select to authenticated using(true);
create policy "catalog read authenticated" on public.resources for select to authenticated using(true);
create policy "questions read authenticated" on public.questions for select to authenticated using(true);
-- Question keys remain server-only. The demo quiz is scored by a route that returns question data without answers.
revoke all on public.questions from anon, authenticated;
grant select (id,module_id,concept_id,question,question_type,difficulty,options,explanation,created_at) on public.questions to authenticated;
create policy "admin manage courses" on public.courses for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin manage modules" on public.modules for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin manage concepts" on public.concepts for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin manage resources" on public.resources for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin manage questions" on public.questions for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin manage coding problems" on public.coding_problems for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "coding problems read" on public.coding_problems for select to authenticated using(true);
create policy "user rows owner" on public.quiz_attempts for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "user rows owner" on public.question_attempts for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "user rows owner" on public.concept_mastery for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "user rows owner" on public.learning_progress for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "user rows owner" on public.coding_attempts for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "user rows owner" on public.learning_sessions for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "user rows owner" on public.recommendations for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "user rows owner" on public.ai_reports for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "achievements read" on public.achievements for select to authenticated using(true);
create policy "user achievements read" on public.user_achievements for select to authenticated using(user_id=auth.uid());
create policy "user achievements insert" on public.user_achievements for insert to authenticated with check(user_id=auth.uid());

-- Seed starter catalog. UUIDs are generated, relationships use natural slugs in app upserts.
insert into public.courses(slug,title,description,category,difficulty) values
('python','Python','Learn to write Python with confidence.','Programming','Beginner'),('dbms','DBMS','Understand relational data and database design.','Core computer science','Intermediate'),('dsa','Data Structures','Build intuition for efficient programs.','Core computer science','Intermediate'),('ml','Machine Learning','Explore how computers learn from examples.','Advanced','Advanced') on conflict(slug) do nothing;
insert into public.modules(course_id,slug,title,description,order_index)
select c.id,'db-norm','Database normalization','Organize data and understand normal forms.',1 from public.courses c where c.slug='dbms'
on conflict(course_id,slug) do nothing;
insert into public.concepts(module_id,name,description,difficulty)
select m.id,v.name,v.description,v.difficulty from public.modules m cross join (values
('Functional dependencies','Understand how attributes determine other attributes.','Beginner'),
('Candidate keys','Identify minimal keys that uniquely identify a row.','Intermediate'),
('First normal form','Organize rows and atomic values.','Beginner'),
('Second normal form','Remove partial dependencies from composite keys.','Intermediate')
) as v(name,description,difficulty) where m.slug='db-norm'
on conflict(module_id,name) do nothing;
insert into public.achievements(name,description,icon) values('First Module','Complete your first learning module','book'),('First Mastery','Reach 80% mastery on a concept','target'),('Garden Explorer','Grow blooming plants in your learning garden','sprout'),('10 Concepts Mastered','Master ten concepts','sparkles'),('Recovery Champion','Strengthen a concept through recovery','heart'),('Consistency Builder','Reach your weekly learning goal','calendar') on conflict(name) do nothing;
