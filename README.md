# 🚀 UMKM Landing Page — Next.js + TypeScript

Landing page profesional untuk UMKM, dibangun dengan Next.js 14, TypeScript, dan Tailwind CSS.
Semua konfigurasi (nama bisnis, produk, warna, kontak, dll) dikelola melalui satu file JSON.

---

## ✨ Fitur

- **CSR (Client-Side Rendering)** — data dimuat dari `data/site.json` via API route
- **Fully customizable** — ubah semua konten cukup dari `data/site.json`
- **Responsive** — support semua ukuran layar (mobile, tablet, desktop)
- **Cross-browser** — kompatibel Chrome, Firefox, Safari, Edge
- **Animasi scroll** — reveal animation berbasis IntersectionObserver (tanpa library berat)
- **WhatsApp CTA** — tombol floating WA + deep link ke semua produk
- **Lightbox galeri** — klik foto untuk fullscreen
- **Skeleton loading** — tampilan loading profesional saat data belum siap
- **Dark mode ready** — CSS variables mendukung dark mode
- **SEO-friendly structure** — heading hierarchy & semantic HTML

---

## 📁 Struktur Project

```
umkm-landing/
├── app/
│   ├── api/config/route.ts    # API endpoint untuk baca site.json
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── WAButton.tsx       # Floating WhatsApp button
│   │   └── LoadingSkeleton.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Features.tsx
│   │   ├── Products.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Gallery.tsx
│   │   └── Contact.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Root page (CSR)
├── data/
│   └── site.json              # ⭐ FILE UTAMA KONFIGURASI
├── hooks/
│   ├── useSiteConfig.ts       # Hook CSR untuk load config
│   └── useReveal.ts           # Hook scroll animation
├── types/
│   └── site.ts                # TypeScript types
├── public/
│   └── images/                # Letakkan semua gambar di sini
├── .env.example
├── .env.local
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🛠️ Cara Install & Jalankan

```bash
# 1. Masuk ke folder project
cd umkm-landing

# 2. Install dependencies
npm install

# 3. Salin env
cp .env.example .env.local

# 4. Jalankan development server
npm run dev

# 5. Buka browser
# http://localhost:3000
```

---

## ⚙️ Cara Kustomisasi

Semua konfigurasi ada di **`data/site.json`**. Tidak perlu ubah kode sama sekali!

### Informasi Bisnis

```json
"site": {
  "name": "Nama UMKM Kamu",
  "tagline": "Tagline singkat",
  "whatsapp": "6281234567890",   // Format: 62 + nomor tanpa 0
  "email": "email@kamu.com",
  "address": "Alamat lengkap",
  "instagram": "username_ig",
  "facebook": "username_fb"
}
```

### Warna Tema

```json
"theme": {
  "primaryColor": "#B45309",    // Warna utama (button, aksen)
  "primaryLight": "#FEF3C7",    // Background ringan
  "primaryMid": "#F59E0B",      // Warna tengah
  "primaryDark": "#78350F",     // Warna gelap
  "accentColor": "#059669",     // Warna aksen
  "bgColor": "#FFFBF5",         // Background halaman
  "textColor": "#1C1917",       // Warna teks utama
  "textMuted": "#78716C"        // Warna teks sekunder
}
```

### Menambah/Mengubah Produk

```json
"products": {
  "items": [
    {
      "id": "1",
      "name": "Nama Produk",
      "description": "Deskripsi singkat",
      "price": "35.000",
      "image": "/images/produk1.jpg",
      "badge": "Terlaris"          // Kosongkan jika tidak ada: ""
    }
  ]
}
```

### Menyembunyikan Section

Setiap section punya toggle `"show": true/false`:

```json
"gallery": { "show": false }     // Sembunyikan galeri
"about":   { "show": true }      // Tampilkan about
```

### Menambah Gambar

1. Letakkan file gambar di folder `public/images/`
2. Referensikan di JSON dengan path `/images/namafile.jpg`

---

## 🚀 Deploy ke Vercel (Gratis)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Ikuti instruksi, pilih framework: Next.js
```

Atau push ke GitHub → connect ke vercel.com → auto deploy!

---

## 📦 Tech Stack

| Library      | Versi  | Kegunaan            |
| ------------ | ------ | ------------------- |
| Next.js      | 14.x   | Framework utama     |
| TypeScript   | 5.x    | Type safety         |
| Tailwind CSS | 3.x    | Styling utility     |
| Lucide React | latest | Icons               |
| clsx         | latest | Conditional classes |

---

## 🎨 Cara Ganti Font

Edit `app/globals.css`, ganti import Google Fonts:

```css
@import url("https://fonts.googleapis.com/css2?family=FONT_KAMU:wght@400;600;700&display=swap");

:root {
  --font-display: "FONT_KAMU", serif;
  --font-body: "FONT_BODY", sans-serif;
}
```

---

## 📞 Support

Butuh bantuan kustomisasi? Hubungi via Fastwork atau WhatsApp.

## Cara mulai dalam 3 langkah:

bashcd umkm-landing
npm install
npm run dev
Buka http://localhost:3000 — langsung jalan.

Struktur penting yang perlu kamu tahu:
data/site.json → satu-satunya file yang perlu diedit klien. Semua konten (nama bisnis, produk, warna, kontak, jam buka, dll) ada di sini. Tidak perlu sentuh kode sama sekali.
public/images/ → taruh semua foto klien di sini, lalu referensikan di JSON dengan /images/namafile.jpg.

Yang sudah ada di project ini:

CSR murni via useSiteConfig hook — load data dari API route yang baca site.json
Theme warna dinamis — ganti primaryColor di JSON, seluruh tampilan berubah otomatis
Scroll reveal animation tanpa library berat
Floating WhatsApp button dengan deep link per produk
Lightbox galeri foto
Skeleton loading yang profesional
Cross-browser compatible (prefixed CSS via autoprefixer)
Responsive semua ukuran layar
Error state yang friendly kalau JSON rusak
README lengkap untuk klien
