alter table public.site_settings
  add column if not exists admin_username text not null default 'admin';

create unique index if not exists site_settings_admin_username_key
  on public.site_settings (admin_username);
