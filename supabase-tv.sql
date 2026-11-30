-- WARHOLA · Pantalla de TV. Pegar TODO en Supabase > SQL Editor > Run (se puede correr de nuevo).
create table if not exists public.tv_estado (
  sala text primary key,
  modo text,
  edicion text,
  botanico text,
  datos jsonb,
  actualizado timestamptz default now()
);
alter table public.tv_estado add column if not exists datos jsonb;
alter table public.tv_estado enable row level security;
drop policy if exists "tv lectura" on public.tv_estado;
create policy "tv lectura" on public.tv_estado for select to anon, authenticated using (true);
drop policy if exists "tv escritura" on public.tv_estado;
create policy "tv escritura" on public.tv_estado for all to anon, authenticated using (true) with check (true);
notify pgrst, 'reload schema';
