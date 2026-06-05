-- RAAAN AU v1.0.0.0.14
-- Jalankan setelah user dibuat di Supabase Authentication > Users.
-- Ganti UUID di bawah dengan Auth User UID milik author/admin.
-- Catatan: schema v13/v14 memakai public.profiles, bukan public.raaan_authors.

insert into public.profiles (
  id,
  username,
  display_name,
  role,
  is_active,
  can_create_project
)
values (
  '2c3b72b8-165a-4610-a28d-ea10fc0190cc',
  'raaan',
  'RAAAN',
  'admin',
  true,
  true
)
on conflict (id) do update set
  username = excluded.username,
  display_name = excluded.display_name,
  role = excluded.role,
  is_active = excluded.is_active,
  can_create_project = excluded.can_create_project,
  updated_at = now();
