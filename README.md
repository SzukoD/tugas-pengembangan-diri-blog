# Catatan Artisan

Blog storytelling tugas Personal Development, dibuat dengan React + Vite.

## Yang perlu kamu ganti

1. `src/content.js`: `profile.nama` dan seluruh isi cerita.
   Ceritanya adalah draf; sesuaikan dengan pengalaman belajar Laravel-mu yang sebenarnya.
2. `index.html`: judul tab browser kalau judul artikel kamu ubah.

## Jalankan di komputer

```bash
npm install
npm run dev
```

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub, lalu push seluruh isi folder ini ke branch `main`.
2. Di GitHub: Settings -> Pages -> Build and deployment -> Source: **GitHub Actions**.
3. Setiap push ke `main` otomatis membangun dan menerbitkan situs.
   Alamatnya: `https://USERNAME.github.io/NAMA-REPO/`

Konfigurasi `base: './'` di `vite.config.js` sudah membuat situs jalan di alamat repo mana pun.
