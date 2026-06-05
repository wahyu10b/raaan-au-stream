# Setup Supabase + Vercel + GitHub untuk RAAAN AU

Status build ini: **Supabase-ready**, bukan lagi cuma wacana di parkiran.

## Mode keamanan

- Public sign-up dikunci: `RAAAN_REGISTER_ENABLED=false`.
- Password author sebaiknya memakai Supabase Auth, bukan localStorage.
- Data AU dapat disimpan sebagai payload terenkripsi AES-GCM sebelum dikirim ke database.
- Service role key tidak boleh masuk frontend. Simpan hanya di server/CI yang aman.

## Alur setup

1. Buat project Supabase.
2. Buka SQL Editor, jalankan `supabase/schema.sql`.
3. Buat bucket Storage bernama `au-assets` bila ingin menyimpan gambar/video.
4. Di Supabase Auth, buat akun author/admin secara manual.
5. Di Vercel, isi Environment Variables dari `.env.example`.
6. Upload repo ke GitHub.
7. Import repo ke Vercel.
8. Deploy.

## Tabel utama

- `profiles`: data author/admin.
- `au_projects`: metadata AU + payload terenkripsi.
- `au_project_versions`: riwayat versi payload.
- `au_assets`: catatan file gambar/video.
- `app_settings`: konfigurasi global, termasuk register lock.

## Sinkronisasi realtime

Adapter `src/services/supabase-storage-adapter.js` menyediakan:
- `listProjects()`
- `saveProject(project)`
- `loadProject(row)`
- `subscribeAuthorProjects(ownerId, callback)`

Frontend utama masih bisa berjalan lokal. Untuk aktivasi penuh Supabase, sambungkan adapter ini ke load/save project utama.


---

# Patch v1.0.0.0.14

## Masalah insert `raaan_authors`

Build v13/v14 memakai tabel:

```sql
public.profiles
```

Bukan:

```sql
public.raaan_authors
```

Jadi insert author/admin yang benar ada di:

```txt
supabase/insert_admin_profile.sql
```

## Kompresi gambar

Modal pilih gambar di author panel otomatis mengecilkan gambar menjadi 50% dari resolusi asli.

## Secret key

Kalau secret/service key pernah terkirim ke chat atau repo, rotate key di dashboard Supabase. Jangan masukkan secret key ke file frontend.
