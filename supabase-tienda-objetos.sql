-- WARHOLA · Dream Objects (productos nuevos de la tienda) y sus fotos
-- Cómo usarlo: en Supabase abrí "SQL Editor", pegá TODO este texto y tocá "Run".
-- El email de abajo (aparece 8 veces) tiene que ser el MISMO con el que entrás al panel de la app.
-- Si usás otro, buscá taliadimari@gmail.com y reemplazalo por el tuyo en todas las líneas. Se puede correr de nuevo sin problema.

-- 1) La tabla de productos
create table if not exists public.tienda_objetos (
  id text primary key,
  nombre text not null,
  descripcion text,
  incluye jsonb not null default '[]'::jsonb,
  precio numeric not null default 0,
  formato text,
  stock integer,
  disponible boolean not null default true,
  fotos jsonb not null default '[]'::jsonb,
  orden integer not null default 0,
  linea text not null default 'dream',
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now()
);

alter table public.tienda_objetos enable row level security;

-- Cualquiera puede VER los productos (los muestra la tienda)
drop policy if exists "objetos lectura publica" on public.tienda_objetos;
create policy "objetos lectura publica" on public.tienda_objetos
  for select to anon, authenticated using (true);

-- SOLO tu usuario administrador puede AGREGAR, CAMBIAR y BORRAR
drop policy if exists "objetos escritura admin" on public.tienda_objetos;
create policy "objetos escritura admin" on public.tienda_objetos
  for all to authenticated
  using (lower(auth.jwt() ->> 'email') = lower('taliadimari@gmail.com'))
  with check (lower(auth.jwt() ->> 'email') = lower('taliadimari@gmail.com'));

-- 2) La carpeta de fotos: pública para verla, con tope de 1 MB por archivo
--    (aunque algo fallara en el celular, Supabase no deja subir fotos pesadas)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('tienda', 'tienda', true, 1048576, array['image/webp','image/jpeg','image/png'])
on conflict (id) do update
  set public = true, file_size_limit = 1048576, allowed_mime_types = array['image/webp','image/jpeg','image/png'];

drop policy if exists "tienda fotos lectura" on storage.objects;
create policy "tienda fotos lectura" on storage.objects
  for select to anon, authenticated using (bucket_id = 'tienda');

drop policy if exists "tienda fotos subir admin" on storage.objects;
create policy "tienda fotos subir admin" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'tienda' and lower(auth.jwt() ->> 'email') = lower('taliadimari@gmail.com'));

drop policy if exists "tienda fotos cambiar admin" on storage.objects;
create policy "tienda fotos cambiar admin" on storage.objects
  for update to authenticated
  using (bucket_id = 'tienda' and lower(auth.jwt() ->> 'email') = lower('taliadimari@gmail.com'))
  with check (bucket_id = 'tienda' and lower(auth.jwt() ->> 'email') = lower('taliadimari@gmail.com'));

drop policy if exists "tienda fotos borrar admin" on storage.objects;
create policy "tienda fotos borrar admin" on storage.objects
  for delete to authenticated
  using (bucket_id = 'tienda' and lower(auth.jwt() ->> 'email') = lower('taliadimari@gmail.com'));

-- Avisa a Supabase que recargue la estructura
notify pgrst, 'reload schema';

-- 3) Fotos extra de las bebidas que ya existen (se suman a la foto de la botella)
create table if not exists public.tienda_fotos (
  id text primary key,
  fotos jsonb not null default '[]'::jsonb,
  actualizado timestamptz not null default now()
);

alter table public.tienda_fotos enable row level security;

drop policy if exists "fotos lectura publica" on public.tienda_fotos;
create policy "fotos lectura publica" on public.tienda_fotos
  for select to anon, authenticated using (true);

drop policy if exists "fotos escritura admin" on public.tienda_fotos;
create policy "fotos escritura admin" on public.tienda_fotos
  for all to authenticated
  using (lower(auth.jwt() ->> 'email') = lower('taliadimari@gmail.com'))
  with check (lower(auth.jwt() ->> 'email') = lower('taliadimari@gmail.com'));

notify pgrst, 'reload schema';
