-- ============================================================
-- Student Learning Dashboard — Supabase Schema
-- Run this in your Supabase SQL editor to bootstrap the DB
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── Profiles ───────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key default uuid_generate_v4(),
  name text not null default 'Student',
  email text unique not null,
  avatar_url text,
  learning_streak integer not null default 0,
  today_progress integer not null default 0,
  weekly_activity boolean[] not null default '{false,false,false,false,false,false,false}',
  created_at timestamptz not null default now()
);

-- ─── Courses ────────────────────────────────────────────────
create table if not exists public.courses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  lessons_left integer not null default 0,
  icon_type text not null check (icon_type in ('react', 'nextjs', 'typescript')),
  accent_color text not null check (accent_color in ('blue', 'green', 'purple')),
  created_at timestamptz not null default now()
);

-- ─── Tasks ──────────────────────────────────────────────────
create table if not exists public.tasks (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null,
  due_in_days integer not null default 7,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  icon_type text not null check (icon_type in ('book', 'code', 'typescript')),
  created_at timestamptz not null default now()
);

-- ─── Activity ───────────────────────────────────────────────
create table if not exists public.activity (
  id uuid primary key default uuid_generate_v4(),
  type text not null check (type in ('lesson', 'quiz', 'progress', 'badge', 'streak')),
  title text not null,
  subtitle text not null,
  hours_ago integer not null default 0,
  created_at timestamptz not null default now()
);

-- ─── Seed Data ──────────────────────────────────────────────
insert into public.profiles (name, email, learning_streak, today_progress, weekly_activity)
values (
  'Mitali',
  'mitali@example.com',
  12,
  80,
  '{true,true,true,true,true,false,false}'
) on conflict do nothing;

insert into public.courses (title, description, progress, lessons_left, icon_type, accent_color)
values
  ('Advanced React', 'Build powerful web applications', 75, 18, 'react', 'blue'),
  ('Next.js Mastery', 'Full-stack React frameworks', 50, 25, 'nextjs', 'green'),
  ('TypeScript', 'Type-safe JavaScript development', 80, 12, 'typescript', 'purple')
on conflict do nothing;

insert into public.tasks (title, description, due_in_days, status, icon_type)
values
  ('Complete React Project', 'Build a real-world project using React', 3, 'in_progress', 'book'),
  ('Next.js API Routes', 'Learn and implement API routes', 5, 'not_started', 'code'),
  ('TypeScript Advanced Types', 'Master advanced TypeScript concepts', 7, 'not_started', 'typescript')
on conflict do nothing;

insert into public.activity (type, title, subtitle, hours_ago)
values
  ('lesson', 'Completed Lesson', 'React Hooks Deep Dive', 2),
  ('quiz', 'Quiz Completed', 'Next.js Fundamentals Quiz', 5),
  ('progress', 'Course Progress', 'Advanced React is now 75%', 24),
  ('badge', 'New Badge Earned', 'Consistent Learner', 48),
  ('streak', 'Streak Extended', '12 days in a row!', 48)
on conflict do nothing;

-- ─── Row Level Security (RLS) ────────────────────────────────
-- Enable RLS
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.tasks enable row level security;
alter table public.activity enable row level security;

-- Public read access (for demo; tighten for production)
create policy "Public read" on public.profiles for select using (true);
create policy "Public read" on public.courses for select using (true);
create policy "Public read" on public.tasks for select using (true);
create policy "Public read" on public.activity for select using (true);
