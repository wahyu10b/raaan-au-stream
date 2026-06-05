# Deployment RAAAN AU v1.0.0.0.6

Project ini static HTML/CSS/JS. Tidak ada build step wajib.

## Vercel
1. Push folder root ini ke GitHub.
2. Import repo ke Vercel.
3. Root Directory: `/`.
4. Build Command: kosongkan.
5. Output Directory: kosongkan.
6. Environment variable Supabase baru diisi nanti saat adapter aktif.

`vercel.json` disiapkan untuk static deployment dengan header dasar dan `cleanUrls: false`, karena link internal masih memakai `.html`.

## Local
```bash
npm install
npm run check
npm run dev
```

## Catatan
`BUNDLED_PROJECTS` tetap kosong. First run memang tanpa AU bawaan, tapi UI sekarang punya empty state yang jelas dan tidak terasa rusak.
