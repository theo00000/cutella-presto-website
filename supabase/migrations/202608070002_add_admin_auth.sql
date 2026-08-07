-- Jalankan bila migration 202608070001_admin_content.sql sudah pernah dijalankan.
alter table public.site_settings
  add column if not exists auth_user_id uuid;
