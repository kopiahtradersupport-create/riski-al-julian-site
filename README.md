# Riski Al Julian — Personal Brand (Next.js + TypeScript + Tailwind)

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```
Butuh Node.js 18.17 atau lebih baru.

## Mengubah isi
- `lib/config.ts` — WhatsApp, Instagram, dan link bisnis.
- `lib/businesses.ts` — kartu bisnis dan poster (termasuk Photobooth Studio) (file gambar di `public/images/business/`).
- `public/images/` — foto hero dan foto About.

## Deploy
- **Vercel (disarankan):** push ke GitHub, lalu Import di vercel.com.
- **VPS / Node:** `npm run build && npm start` di belakang Nginx atau PM2.
