# YuuDev Links

Halaman satu tautan (*link in bio*) resmi **YuuDev** bergaya 16-bit Apple klasik (System 7 / Mac OS Sky Blue), ringan tanpa framework berat, responsif dari layar `320px` hingga desktop, dan siap dideploy langsung ke Vercel.

## Fitur Utama

- **Desain 16-bit Apple klasik:** pita pelangi 6 warna, jendela bergaris judul retro, dan kotak ikon piksel SVG buatan khusus untuk tiap platform.
- **Mode Terang & Gelap:** kontras tinggi (lolos WCAG AA/AAA) dengan penyimpanan preferensi otomatis di `localStorage`.
- **Konfigurasi 1 file:** seluruh profil dan daftar tautan diatur di `config.js` tanpa perlu menyentuh HTML/CSS.
- **Aksesibel & ringan:** HTML5 semantik, dukungan keyboard penuh (`Tab`, `Enter`, `Escape`), `prefers-reduced-motion`, dan 0 dependensi eksternal.

## Struktur File

- `index.html`: struktur semantik, Open Graph meta, dan favicon piksel SVG.
- `styles.css`: sistem tema 16-bit Terang/Gelap dan tata letak responsif.
- `config.js`: konfigurasi profil dan daftar tautan (Lynk.id, YouTube, TikTok, GitHub, Shutterstock, Instagram, Facebook).
- `app.js`: rendering dinamis, ikon SVG piksel, toggle tema, dan tombol salin tautan.
- `vercel.json`: konfigurasi static hosting & security headers untuk Vercel.

## Deploy ke Vercel

1. Buka [vercel.com/new](https://vercel.com/new).
2. Import repositori `wongsxs/yuudev-links`.
3. Klik **Deploy** (tidak perlu perintah build tambahan).
