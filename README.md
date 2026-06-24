# KETUPAT — Kerjain Tugas Cepat

Landing page jasa ngerjain tugas coding & mahasiswa. Tema hacker/terminal.
Stack: **Vue 3 + Vite + Tailwind CSS v4**.

## Fitur
- Hero + tombol **Chat WhatsApp** & ilustrasi SVG mahasiswa ngoding
- Section: Testimoni, Pricelist, FAQ, About Us, Footer
- Tema hacker: matrix rain, typewriter, glitch, scanlines, scroll-reveal
- Full responsive (mobile → desktop)

## Setup lokal
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # output ke dist/
npm run preview
```

## Ganti nomor WhatsApp
Edit `src/config.js` → `WHATSAPP_NUMBER` (format internasional tanpa `+`, contoh `628123...`).

## Deploy ke Vercel
1. Push repo ke GitHub.
2. Di Vercel → **Add New → Project** → import repo.
3. Framework auto-detect **Vite** (sudah ada `vercel.json`). Klik **Deploy**.

Atau via CLI:
```bash
npm i -g vercel
vercel            # preview
vercel --prod     # production
```
