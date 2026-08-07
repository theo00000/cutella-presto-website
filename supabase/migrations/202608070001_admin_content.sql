-- Jalankan file ini di Supabase SQL Editor, atau dengan Supabase CLI.
-- Semua tabel memakai RLS. Aplikasi admin mengaksesnya melalui server-only
-- secret key; jangan menaruh secret key pada variabel NEXT_PUBLIC_.

create table if not exists public.site_settings (
  id text primary key default 'default' check (id = 'default'),
  visi text not null default '',
  admin_name text not null default 'Admin Cutella',
  admin_email text not null default 'admin@cutellapresto.id',
  admin_avatar_url text not null default '',
  auth_user_id uuid,
  updated_at timestamptz not null default now()
);

create table if not exists public.misi (
  id uuid primary key default gen_random_uuid(),
  isi text not null check (char_length(trim(isi)) > 0),
  urutan integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.testimoni (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (char_length(trim(nama)) > 0),
  kota text not null default '',
  rating smallint not null default 5 check (rating between 1 and 5),
  isi text not null default '',
  foto text not null default '',
  aktif boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;
alter table public.misi enable row level security;
alter table public.testimoni enable row level security;

insert into public.site_settings (id, visi)
values ('default', 'Menjadi pelopor keripik singkong presto berkualitas yang dikenal luas oleh masyarakat Indonesia dengan mengutamakan kualitas, inovasi, dan kepuasan pelanggan.')
on conflict (id) do nothing;

insert into public.misi (isi, urutan)
select seed.isi, seed.urutan
from (values
  ('Menghasilkan keripik berkualitas tinggi.', 0),
  ('Menjaga proses produksi yang higienis.', 1),
  ('Mendukung petani lokal Jember.', 2),
  ('Mengembangkan inovasi rasa baru.', 3),
  ('Memberikan pelayanan terbaik kepada pelanggan.', 4)
) as seed(isi, urutan)
where not exists (select 1 from public.misi);
