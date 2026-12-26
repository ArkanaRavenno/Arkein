export interface CaseStudy {
  id: string;
  tag: string;
  tagColor: string;
  title: string;
  stack: string[];
  challenge: string;
  architecture: string;
  impactBadge: string;
  impactDesc: string;
  repoUrl?: string;
  note?: string;
  role?: string;
}

export const projects: CaseStudy[] = [
  {
    id: "sistem-pos-multi-cabang",
    tag: "SISTEM OPERASIONAL / POS OFFLINE-FIRST",
    tagColor: "text-sky-frost",
    title: "Sistem POS Multi-Cabang",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Dexie", "Prisma", "PostgreSQL"],
    challenge: "Operasional kasir multi-cabang harus tetap berjalan saat koneksi tidak stabil, dengan shift kasir, alur workshop, dan penagihan antar-cabang yang konsisten.",
    architecture: "PWA offline-first dengan penyimpanan lokal dan sinkronisasi ke server: kasir dan shift, SPK barcode workshop, billing antar-cabang, Layar Customer dual-screen (Portable Monitor Customer), dan studio 3D untuk katalog produk.",
    impactBadge: "Dipakai Operasional Harian",
    impactDesc: "Sistem produksi untuk transaksi dan alur workshop multi-cabang, dirancang agar kasir tetap bisa bekerja offline lalu tersinkron saat koneksi kembali.",
    note: "Proyek internal — detail disamarkan",
    role: "Software Engineer"
  },
  {
    id: "sistem-dispatch-logistik",
    tag: "SISTEM OPERASIONAL / LOGISTIK",
    tagColor: "text-arctic-cobalt",
    title: "Sistem Dispatch Logistik",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "MapLibre GL"],
    challenge: "Pengiriman antar-cabang dan ke pelanggan perlu penjadwalan dispatch yang rapi, pelacakan armada, dan serah-terima ke kurir pihak ketiga yang tercatat.",
    architecture: "Aplikasi dispatch dan logistik internal dengan peta interaktif berbasis MapLibre GL, terintegrasi dengan sistem POS untuk pengiriman armada toko dan handoff ke kurir pihak ketiga.",
    impactBadge: "Dispatch & Handoff Terintegrasi",
    impactDesc: "Alur pengiriman dari pesanan POS sampai serah-terima kurir tercatat dalam satu sistem, mengurangi pencatatan manual yang terpisah.",
    note: "Proyek internal — detail disamarkan",
    role: "Software Engineer"
  },
  {
    id: "moonolith",
    tag: "E-COMMERCE / PAYMENT",
    tagColor: "text-pure-platinum",
    title: "Moonolith Cloth Store",
    stack: ["Laravel 12", "Vue 3", "Midtrans Snap", "MySQL"],
    challenge: "Toko pakaian online membutuhkan katalog, keranjang, dan pembayaran digital yang mulus tanpa mengorbankan kemudahan pengelolaan produk.",
    architecture: "Storefront Laravel 12 dengan antarmuka Vue 3 dan pembayaran Midtrans Snap, menunjukkan rentang stack di luar ekosistem Next.js.",
    impactBadge: "Checkout dengan Midtrans Snap",
    impactDesc: "Pengalaman belanja end-to-end dari katalog sampai pembayaran, dibangun dengan stack PHP modern dan frontend reaktif.",
    role: "Full-Stack Developer"
  },
  {
    id: "arkein",
    tag: "MODERN WEB / INTERACTION DESIGN",
    tagColor: "text-arctic-cobalt",
    title: "Arkein: Portofolio Interaktif",
    stack: ["Astro 5", "Tailwind CSS v4", "GSAP", "TypeScript"],
    challenge: "Mewujudkan antarmuka glassmorphism yang hidup dan interaktif tanpa membebani pengunjung dengan JavaScript yang tidak perlu.",
    architecture: "Island Architecture berbasis Astro dengan animasi GSAP yang menghormati preferensi reduced-motion, komponen modular, dan data proyek terstruktur.",
    impactBadge: "Statis, Ringan, Interaktif",
    impactDesc: "Halaman statis dengan interaksi kinetik di sisi klien, dibangun dan diverifikasi lewat build lokal sebelum dirilis.",
    repoUrl: "https://github.com/ArkanaRavenno/Arkein",
    role: "Creator & Developer"
  }
];

export const archivedProjects: CaseStudy[] = [
  {
    id: "festika",
    tag: "ARSIP / KOMPETISI",
    tagColor: "text-pure-platinum",
    title: "Festika Platform",
    stack: ["HTML5", "CSS3 / Tailwind", "JavaScript ES6"],
    challenge: "Platform kompetisi dan kalkulator interaktif yang cepat dan responsif di berbagai perangkat.",
    architecture: "Frontend semantik dengan kalkulator interaktif Vanilla JavaScript ES6 dan pipeline Tailwind CSS.",
    impactBadge: "Arsip Kompetisi",
    impactDesc: "Karya awal yang disimpan sebagai arsip perjalanan belajar dan kompetisi.",
    repoUrl: "https://github.com/ArkanaRavenno/festika-project",
    role: "Frontend Developer"
  }
];
