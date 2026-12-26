# ⚡ ARKEIN — Engineering Portfolio

<div align="center">

[![Astro](https://img.shields.io/badge/Astro-5.0+-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)

<p align="center">
  <strong>Portofolio Software Engineer — Sistem Operasional Bisnis Multi-Cabang</strong><br>
  POS offline-first, dispatch logistik, dan pembayaran, dirancang dengan estetika <em>Aurora Glassmorphism</em> dan arsitektur web modern.
</p>

[🛠️ Tech Stack](#-arsitektur--tech-stack) • [📂 Struktur Proyek](#-struktur-direktori) • [👤 Tentang Pengembang](#-tentang-pengembang)

</div>

---

## 🌟 Tentang Arkein

**Arkein** adalah portofolio rekayasa perangkat lunak milik **Arkana Ravenno** (`@ArkanaRavenno`), software engineer yang membangun dan mengoperasikan sistem bisnis nyata untuk operasional multi-cabang: POS offline-first, dispatch logistik, dan pembayaran.

Dibangun di atas **Astro 5** dan **Tailwind CSS v4** dengan prinsip *Aurora Glassmorphism & Arctic Eclipse* dan *Island Architecture* — halaman statis yang ringan dengan interaksi kinetik di sisi klien. Studi kasus proyek internal ditampilkan secara anonim dengan detail yang disamarkan.

---

## ✨ Fitur & Modul Utama

| Modul | Deskripsi & Sorotan Teknis |
|---|---|
| **00. Developer Console** | HUD interaktif di Hero dengan waveform SVG real-time dan telemetry bar. |
| **01. Biography & Vitals** | Latar belakang, peran saat ini, dan kartu persona interaktif. |
| **02. Engineering Philosophy** | Siklus rekayasa: audit & spesifikasi, arsitektur & implementasi, QA & verifikasi, operasional & iterasi. |
| **03. Featured Projects** | Studi kasus: Sistem POS Multi-Cabang dan Sistem Dispatch Logistik (anonim), Moonolith Cloth Store, dan Arkein; Festika di bagian arsip. |
| **04. Capabilities Bento Matrix** | Matriks kemampuan (Frontend, Backend & Data, Engineering Standards) dengan drawer terminal interaktif. |
| **05. Contact Dock** | Kanal komunikasi: WhatsApp, Instagram, dan GitHub. |

---

## 🛠️ Arsitektur & Tech Stack

- **Core Framework:** [Astro 5](https://astro.build/) — Island architecture untuk payload client minimal.
- **Styling Engine:** [Tailwind CSS v4](https://tailwindcss.com/) — berbasis CSS variabel generasi baru (`@tailwindcss/vite`).
- **Motion:** [GSAP 3.15](https://greensock.com/gsap/) — ScrollTrigger, kinetic tilt, dan animasi yang menghormati `prefers-reduced-motion`.
- **Bahasa:** [TypeScript 5.9](https://www.typescriptlang.org/) — type safety pada data proyek dan komponen.
- **Palet Warna "Arctic Eclipse":**
  - Void Deep Space: `#020408` / `#050914`
  - Arctic Cobalt: `#38bdf8`
  - Sky Frost: `#60a5fa`
  - Pure Platinum: `#f8fafc`

Stack yang ditampilkan di portofolio (pekerjaan produksi): Next.js 16, React 19, TypeScript, Tailwind v4, Dexie (offline-first PWA), Prisma, PostgreSQL, Node.js, REST API, Xendit, WhatsApp API, MapLibre GL, Docker/Coolify, Laravel 12, Vue 3, Midtrans Snap, dan Vitest.

---

## 📂 Struktur Direktori

```text
Arkein/
├── public/                 # Aset statis publik (logo, icons)
│   └── assets/
├── src/
│   ├── components/         # Komponen arsitektur Astro modular
│   │   ├── AboutMe.astro            # Bagian biografi & kartu profil
│   │   ├── CapabilitiesBento.astro  # Matriks stack & terminal drawers
│   │   ├── CaseStudies.astro        # Studi kasus proyek & arsip
│   │   ├── ContactFooter.astro      # Kanal kontak & footer dock
│   │   ├── Hero.astro               # Developer console & waveform
│   │   ├── Navigation.astro         # Floating glass navigation bar
│   │   └── Philosophy.astro         # Siklus & prinsip rekayasa
│   ├── data/               # Data statis terstruktur
│   │   └── projects.ts              # Data studi kasus proyek
│   ├── layouts/            # Layout utama & engine animasi GSAP
│   │   └── Layout.astro             # Global layout, glass shaders & tilt
│   ├── pages/              # Routing Astro
│   │   └── index.astro              # Halaman beranda utama
│   └── styles/             # Desain global & aturan utilitas
│       └── global.css               # Token warna Aurora, HUD & efek kaca
├── astro.config.mjs        # Konfigurasi Astro + Tailwind v4 Vite plugin
├── package.json            # Manifest paket dependensi & skrip
└── tsconfig.json           # Konfigurasi TypeScript
```

---

## ⚙️ Pengembangan Lokal

```bash
npm install
npm run dev     # dev server
npm run build   # build produksi ke dist/
npx astro check # type check
```

Klaim performa di portofolio ini ditulis secara kualitatif; angka hanya dicantumkan bila hasil pengukuran terbaru mendukungnya.

---

## 👤 Tentang Pengembang

**Arkana Ravenno** (*Arkein*) — software engineer berbasis di Mojokerto, Jawa Timur, Indonesia.

- **GitHub:** [@ArkanaRavenno](https://github.com/ArkanaRavenno)
- **Instagram:** [@ark.rvnn](https://instagram.com/ark.rvnn)
- **Email:** [arkana.ravenno@gmail.com](mailto:arkana.ravenno@gmail.com)

---

<div align="center">
  <sub>© 2026 Arkein. Designed with Aurora Glassmorphism & Arctic Precision.</sub>
</div>
