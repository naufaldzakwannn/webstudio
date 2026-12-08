export type ServiceEmphasis = "primary" | "standard" | "quiet";

export type Service = {
  slug: string;
  title: string;
  description: string;
  detail: string;
  includes: string[];
  suitableFor: string;
  emphasis: ServiceEmphasis;
  preview: string;
};

export const services: Service[] = [
  {
    slug: "landing-page",
    title: "Landing Page",
    description: "Satu halaman dengan satu tujuan: membuat pengunjung bertindak. Pesannya jelas, dimuat cepat.",
    detail: "Cocok saat Anda meluncurkan produk, kelas, acara, atau kampanye. Kami menyusun pesannya lebih dulu, baru tampilannya, lalu memastikan halaman cepat dibuka di ponsel.",
    includes: ["Penyusunan pesan dan struktur halaman", "Desain dan pengembangan", "Formulir atau tombol aksi yang terhubung", "Pengukuran dasar (analytics)"],
    suitableFor: "Peluncuran dengan satu tujuan yang jelas.",
    emphasis: "standard",
    preview: "/services/landing-page.svg",
  },
  {
    slug: "business-website",
    title: "Business Website",
    description: "Website perusahaan multi-halaman yang menjelaskan bisnis Anda dengan jernih dan mudah dikelola sendiri.",
    detail: "Website perusahaan yang menjelaskan apa yang Anda kerjakan, untuk siapa, dan bagaimana mulai bekerja sama, dengan konten yang bisa diperbarui tim Anda sendiri.",
    includes: ["Struktur halaman dan arsitektur konten", "Desain mengikuti brand Anda", "Panel pengelolaan konten (CMS)", "Dasar SEO dan performa", "Pelatihan singkat untuk tim Anda"],
    suitableFor: "Perusahaan yang butuh kehadiran online yang bisa dikelola sendiri.",
    emphasis: "standard",
    preview: "/services/business-website.svg",
  },
  {
    slug: "custom-web-application",
    title: "Custom Web Application",
    description: "Dashboard, portal, atau sistem internal yang dibangun mengikuti alur kerja bisnis Anda, bukan sebaliknya.",
    detail: "Kami mulai dari alur kerja yang sekarang berjalan, lalu merancang sistem yang menyederhanakannya, bukan memaksa tim Anda menyesuaikan diri dengan perangkat lunak jadi.",
    includes: ["Pemetaan alur kerja", "Desain antarmuka dan sistem komponen", "Backend, basis data, dan autentikasi", "Integrasi dengan sistem yang sudah ada", "Pengujian dan dokumentasi"],
    suitableFor: "Proses internal yang masih berjalan lewat spreadsheet atau pesan.",
    emphasis: "primary",
    preview: "/services/custom-web-app.svg",
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    description: "Merombak website lama yang sudah tidak mewakili bisnis Anda, tanpa kehilangan peringkat pencarian.",
    detail: "Kami mengaudit website Anda saat ini, memutuskan apa yang dipertahankan, lalu merombaknya dengan rencana migrasi agar trafik dan peringkat pencarian tidak hilang.",
    includes: ["Audit website saat ini", "Rencana migrasi URL dan SEO", "Desain ulang dan pengembangan", "Peluncuran bertahap"],
    suitableFor: "Website lama yang tidak lagi mewakili bisnis Anda.",
    emphasis: "standard",
    preview: "/services/website-redesign.svg",
  },
  {
    slug: "maintenance-optimization",
    title: "Maintenance & Optimization",
    description: "Pembaruan, pemantauan, dan perbaikan performa berkelanjutan agar website tetap cepat dan aman.",
    detail: "Website yang dirilis bukan akhir pekerjaan. Kami menjaganya tetap mutakhir, aman, dan cepat, dengan laporan yang jelas tentang apa yang dikerjakan.",
    includes: ["Pembaruan dependensi dan keamanan", "Pemantauan uptime dan error", "Perbaikan performa (Core Web Vitals)", "Perubahan kecil berkala"],
    suitableFor: "Website yang sudah berjalan dan perlu dijaga.",
    emphasis: "quiet",
    preview: "/services/maintenance.svg",
  },
];
