-- RAAAN AU Supabase Schema v1.0.0.0.13
-- Jalankan di Supabase SQL Editor.
-- Catatan keamanan:
-- 1. Aktifkan RLS.
-- 2. Jangan pernah menaruh service_role key di frontend.
-- 3. Payload AU dapat disimpan terenkripsi dari client sebelum upsert.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_.]{3,32}$'),
  display_name text not null,
  avatar_url text,
  role text not null default 'author' check (role in ('admin','author','reader')),
  is_active boolean not null default true,
  can_create_project boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.au_projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  slug text unique,
  title text not null,
  description text default '',
  status text not null default 'ongoing' check (status in ('ongoing','completed','draft','paused')),
  visibility text not null default 'private' check (visibility in ('private','public','unlisted')),
  cover_url text,
  metadata jsonb not null default '{}'::jsonb,
  payload_ciphertext text,
  payload_iv text,
  payload_salt text,
  payload_version text not null default 'AU_STREAM_V12_5_FORMAT',
  content_hash text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.au_project_versions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.au_projects(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  version_label text not null,
  payload_ciphertext text not null,
  payload_iv text not null,
  payload_salt text not null,
  content_hash text,
  created_at timestamptz not null default now()
);

create table if not exists public.au_assets (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.au_projects(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  bucket text not null default 'au-assets',
  path text not null,
  public_url text,
  mime_type text,
  size_bytes bigint default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

insert into public.app_settings(key, value)
values ('auth', '{"registerEnabled": false, "mode": "invite_only"}'::jsonb)
on conflict (key) do update set value = excluded.value, updated_at = now();

alter table public.profiles enable row level security;
alter table public.au_projects enable row level security;
alter table public.au_project_versions enable row level security;
alter table public.au_assets enable row level security;
alter table public.app_settings enable row level security;

drop policy if exists "profiles_select_active" on public.profiles;
create policy "profiles_select_active"
on public.profiles for select
using (is_active = true);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "projects_select_public_or_owner" on public.au_projects;
create policy "projects_select_public_or_owner"
on public.au_projects for select
using (visibility in ('public','unlisted') or owner_id = auth.uid());

drop policy if exists "projects_insert_owner" on public.au_projects;
create policy "projects_insert_owner"
on public.au_projects for insert
with check (owner_id = auth.uid());

drop policy if exists "projects_update_owner" on public.au_projects;
create policy "projects_update_owner"
on public.au_projects for update
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

drop policy if exists "projects_delete_owner" on public.au_projects;
create policy "projects_delete_owner"
on public.au_projects for delete
using (owner_id = auth.uid());

drop policy if exists "versions_owner_all" on public.au_project_versions;
create policy "versions_owner_all"
on public.au_project_versions for all
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

drop policy if exists "assets_owner_all" on public.au_assets;
create policy "assets_owner_all"
on public.au_assets for all
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

drop policy if exists "settings_public_read" on public.app_settings;
create policy "settings_public_read"
on public.app_settings for select
using (true);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

drop trigger if exists projects_touch_updated_at on public.au_projects;
create trigger projects_touch_updated_at
before update on public.au_projects
for each row execute function public.touch_updated_at();


-- Patch v1.0.0.0.14: aman dijalankan ulang kalau table sudah telanjur dibuat.
alter table public.profiles add column if not exists can_create_project boolean not null default true;

-- Register publik tetap dikunci by default. Author dibuat manual oleh admin Supabase.
insert into public.app_settings(key, value)
values ('auth', '{"registerEnabled": false, "mode": "invite_only"}'::jsonb)
on conflict (key) do update set value = excluded.value, updated_at = now();
