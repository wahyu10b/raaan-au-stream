# Kompresi Gambar 50% + Enkripsi Payload

## Kompresi gambar

Saat author memilih file gambar dari modal gambar, file akan:

1. Dibaca di browser.
2. Dikecilkan ke 50% dari lebar dan tinggi asli.
3. Dikodekan sebagai WebP jika browser mendukung.
4. Fallback ke JPEG jika WebP gagal.
5. Masuk ke input gambar sebagai data URL hasil kompres.

Contoh:

- Asli: 1080x1920
- Hasil: 540x960

GIF dan SVG tidak dikompres agar tidak rusak.

## Enkripsi AU

Payload JSON AU dienkripsi pakai AES-GCM 256-bit sebelum disimpan ke Supabase melalui adapter.
Key berasal dari passphrase author memakai PBKDF2 SHA-256 dengan 210000 iterasi.

Field hasil enkripsi:

- `payload_ciphertext`
- `payload_iv`
- `payload_salt`
- `payload_version`

## Penting

Enkripsi client-side ini melindungi payload di database dari pembacaan mentah. Tapi kalau passphrase author hilang, data terenkripsi tidak bisa dibuka. Ya, keamanan kadang memang galak kayak guru piket.
