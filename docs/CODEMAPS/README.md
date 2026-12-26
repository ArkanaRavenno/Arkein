# Codemaps — Arkein

Peta arsitektur token-lean: struktur folder, entry point, dan alur data — supaya agent baru bisa orientasi cepat tanpa membaca seluruh codebase.

## Struktur Awal Proyek
```
src/
├── components/    # Komponen UI (Hero, AboutMe, Philosophy, CaseStudies, CapabilitiesBento, ContactFooter, Navigation)
├── data/          # Data statis terstruktur (projects.ts: projects + archivedProjects)
├── layouts/       # Base Layout Astro (Layout.astro)
├── pages/         # Route halaman (index.astro)
└── styles/        # Global CSS & Tailwind v4 @theme tokens (global.css)
```

## Aturan
- Codemap diperbarui setiap kali struktur folder atau domain modul berubah signifikan.
