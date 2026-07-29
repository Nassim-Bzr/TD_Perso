-- ============================================================
-- TD « Mes notes » — table à créer dans Supabase
-- Dashboard > SQL Editor > New query → coller → Run
-- (peut être exécuté dans le MÊME projet Supabase qu'Estimo :
--  c'est une table indépendante)
-- ============================================================

create table if not exists public.notes (
  id       uuid primary key default gen_random_uuid(),
  titre    text not null,
  contenu  text not null default '',
  cree_le  timestamptz not null default now()
);

-- Le TD ne demande pas d'authentification : on active quand même le RLS
-- (bonne pratique) avec des policies ouvertes à la clé publique `anon`.
-- Choix assumé et expliqué à l'oral : dans une vraie app, on restreindrait
-- avec `auth.uid()` comme dans le TP de groupe.
alter table public.notes enable row level security;

create policy "notes : lecture publique"
  on public.notes for select using (true);

create policy "notes : insertion publique"
  on public.notes for insert with check (true);

create policy "notes : modification publique"
  on public.notes for update using (true);

create policy "notes : suppression publique"
  on public.notes for delete using (true);
