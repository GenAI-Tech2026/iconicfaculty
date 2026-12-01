-- ============================================================
-- Iconic Faculty — Blogs & Automated Articles Table
-- Table: public.iconic_blogs
-- Paste into Supabase SQL Editor and click Run.
-- ============================================================

create table if not exists public.iconic_blogs (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  slug         text not null unique,
  summary      text,
  content      text not null,
  category     text not null default 'EAMCET Prep',
  tags         text[] not null default '{}',
  cover_image  text,
  source_url   text,
  external_id  text unique,
  author       text not null default 'Iconic Faculty',
  is_published boolean not null default true,
  deleted_at   timestamptz,
  published_at timestamptz not null default now(),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists iconic_blogs_slug_idx
  on public.iconic_blogs (slug);

create index if not exists iconic_blogs_pub_idx
  on public.iconic_blogs (is_published, deleted_at, published_at desc);

create index if not exists iconic_blogs_category_idx
  on public.iconic_blogs (category);

drop trigger if exists iconic_blogs_touch on public.iconic_blogs;
create trigger iconic_blogs_touch before update on public.iconic_blogs
  for each row execute function public.iconic_touch_updated_at();

alter table public.iconic_blogs enable row level security;

drop policy if exists iconic_blogs_public_select on public.iconic_blogs;
create policy iconic_blogs_public_select on public.iconic_blogs
  for select using (is_published = true and deleted_at is null);

-- Automation run log for scheduled/bot publishing (4-6 posts/day)
create table if not exists public.iconic_blog_runs (
  id          uuid primary key default gen_random_uuid(),
  job_name    text not null default 'automation',
  external_id text,
  blog_id     uuid references public.iconic_blogs (id) on delete set null,
  status      text not null check (status in ('published', 'updated', 'skipped', 'failed')),
  message     text,
  created_at  timestamptz not null default now()
);

create index if not exists iconic_blog_runs_time_idx
  on public.iconic_blog_runs (created_at desc);

alter table public.iconic_blog_runs enable row level security;
