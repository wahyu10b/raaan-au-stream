# Supabase Plan v1.0.0.0.6

Supabase belum aktif di runtime. Struktur ini hanya disiapkan agar migrasi tidak perlu bongkar besar.

## Tabel target
- `raaan_au_projects`
- `raaan_au_accounts`
- `raaan_au_history`
- `raaan_au_favorites`
- `raaan_au_progress`

## Bucket target
- `raaan-au-assets`

## Prinsip migrasi
- localStorage tetap pola `raaan_au_{data_name}`.
- Adapter Supabase aktif setelah schema, bucket, dan RLS selesai.
- Jangan simpan secret service role di frontend. Pakai anon key + RLS.
