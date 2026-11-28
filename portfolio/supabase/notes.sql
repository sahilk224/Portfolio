-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Guestbook notes: anyone can read visible notes and post one; only the editor can hide or delete.
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  text text not null check (char_length(text) between 1 and 280),
  name text not null default 'anonymous' check (char_length(name) <= 40),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.notes enable row level security;
drop policy if exists "notes read" on public.notes;
create policy "notes read" on public.notes for select using (hidden = false or public.is_site_editor());
drop policy if exists "notes post" on public.notes;
create policy "notes post" on public.notes for insert with check (hidden = false);
drop policy if exists "notes edit" on public.notes;
create policy "notes edit" on public.notes for update using (public.is_site_editor()) with check (public.is_site_editor());
drop policy if exists "notes delete" on public.notes;
create policy "notes delete" on public.notes for delete using (public.is_site_editor());
