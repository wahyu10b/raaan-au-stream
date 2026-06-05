# Keamanan Key Supabase

## Wajib

1. Jangan pernah menaruh secret/service role key di frontend, GitHub, ZIP publik, HTML, atau JavaScript client.
2. Hanya `anon`/`publishable` key yang boleh dipakai di frontend, dan itu pun harus ditemani RLS policy yang benar.
3. Kalau secret key pernah terkirim ke chat, screenshot, repo, atau file yang bisa dibuka orang lain: rotasi/revoke key dari Supabase Dashboard.
4. Register publik default dikunci: `registerEnabled = false` dan `allowPublicRegister = false`.

## Yang dipakai project

- Data AU disimpan sebagai payload AES-GCM.
- Kunci enkripsi berasal dari passphrase author, bukan secret key Supabase.
- Gambar dikompres 50% resolusi sebelum disimpan sebagai data URL lokal atau sebelum upload via adapter Supabase.

## Insert admin benar untuk schema v14

Gunakan `supabase/insert_admin_profile.sql`.
Schema ini memakai `public.profiles`, bukan `public.raaan_authors`.
