-- Profile publik menggunakan row pengaturan yang sama dengan Visi dan akun admin.
-- Jalankan migration ini pada project Supabase yang digunakan aplikasi.
alter table public.site_settings
  add column if not exists profile_title text,
  add column if not exists profile_description text,
  add column if not exists profile_company_info text,
  add column if not exists profile_image_url text,
  add column if not exists profile_image_alt text,
  add column if not exists profile_founded_year text;
