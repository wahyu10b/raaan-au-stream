# RAAAN AU v1.0.0.0.14

Build statis siap upload. UI/UX utama tidak diubah dari build sebelumnya. Patch ini fokus ke auth lokal, seed akun awal, dan struktur project yang lebih rapi untuk tahap integrasi Supabase nanti.

## Entry
- `index.html` untuk pembaca
- `public/page/pageauthor/home.html` untuk author/editor



## Storage lokal
Semua key memakai prefix `raaan_au_`:
- `raaan_au_projects`
- `raaan_au_accounts`
- `raaan_au_session`
- `raaan_au_favorites`
- `raaan_au_history`
- `raaan_au_progress`
- `raaan_au_assets`

## Catatan Supabase
Belum ada koneksi Supabase di versi ini. Struktur data tetap dipertahankan agar nanti migrasi/encrypt script bisa dilakukan tanpa merombak format AU.


## Deploy Ready

Versi ini disiapkan untuk GitHub + Vercel static deployment dan placeholder Supabase. Runtime Supabase belum diaktifkan.


## First run
Build v1.0.0.0.14 tidak membawa AU bawaan. Tambahkan AU dari panel Author agar card, cover, favorit, dan riwayat aktif. Empty state tetap ditampilkan agar UI tidak terasa rusak.


## Runtime bootstrap
Build ini memanggil `bootRaaanAu()` otomatis pada `DOMContentLoaded`, menyembunyikan loading screen melalui `hideLoading()`, dan menampilkan panel error runtime bila JS crash.


## v1.0.0.0.14

- Kompresi gambar 50% resolusi asli di modal author.
- AES-GCM payload encryption scaffold diperkuat dengan base64 chunking.
- Supabase SQL insert admin diperbaiki untuk table `public.profiles`.
- Secret scanner ditambahkan untuk mencegah secret/service key masuk repo.
