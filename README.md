# Nama Studio — Website Jasa Pembuatan Website

Website editorial untuk web development studio. Next.js 16 (App Router), TypeScript,
Tailwind CSS v4, React 19. Server Components sebagai default.

```bash
npm install
npm run dev      # pengembangan
npm run lint     # ESLint (flat config native)
npm run build    # build produksi
```

## Struktur

```
app/            layout, homepage, halaman (services, portfolio, about, contact), globals.css
components/
  layout/       Navbar (satu-satunya Client Component), Footer
  sections/     Hero, Introduction, Services, Portfolio, Process, Technology, Testimonials, CTA
  portfolio/    ProjectShowcase
  ui/           Button, Container, Section, ServiceItem, ProcessStep
lib/data/       site, services, projects, process, technologies, testimonials, studio
lib/utils/      cn (clsx + tailwind-merge, hanya dipakai di Server Components)
public/         projects/, services/ (placeholder SVG, ganti dengan visual project asli)
```

Konten (project, layanan, testimonial, fakta studio) ada di `lib/data/`, bukan di JSX.
Testimonial dan project masih placeholder: ganti sebelum situs dipublikasikan.

## Design system

Token di `app/globals.css` (CSS variables, dijembatani ke Tailwind lewat `@theme inline`).

| Token      | Nilai     |
| ---------- | --------- |
| background | `#F6F5F1` |
| surface    | `#FCFBF8` |
| foreground | `#15161B` |
| muted      | `#6E6F76` |
| accent     | `#2645F5` |
| border     | `#E4E1D8` |

Font (`next/font/google`): Fraunces 400 (heading, termasuk italic), IBM Plex Sans 400/500/600 (body),
IBM Plex Mono 400 (label teknis, tidak di-preload). Gutter halaman dan jarak "bleed" ke tepi layar
berasal dari satu sumber: `--page-gutter` dan `--bleed`.

## Catatan performa

- **Client JS**: hanya `Navbar.tsx` yang memakai `"use client"`. Posisi scroll dibaca lewat
  `IntersectionObserver` (bukan listener `scroll`). Navbar memakai `clsx`, bukan `cn`, supaya
  `tailwind-merge` tidak ikut ke bundle client.
- **Motion**: hanya `opacity`/`transform`/`clip-path`. Scroll reveal memakai CSS native
  (`animation-timeline: view()`) dan tidak didefinisikan sama sekali saat `prefers-reduced-motion: reduce`.
  Elemen kandidat LCP (headline, gambar Hero) memakai animasi `rise` yang hanya `transform`,
  agar tidak pernah tersembunyi (`opacity: 0`) saat first paint.
- **Gambar**: `next/image` di semua tempat. Hanya gambar Hero yang `priority`; sisanya lazy.
  Preview layanan hanya dirender di `md+` sehingga tidak diunduh di mobile.
  `next.config.ts` mengaktifkan AVIF/WebP dan membatasi `deviceSizes` sampai 1920px
  (default Next sampai 3840px). Placeholder saat ini SVG, jadi pengaturan format baru
  berpengaruh begitu screenshot raster (PNG/JPG) masuk. Beri `width`/`height` asli agar rasio benar.
- **Font**: bobot yang tidak dipakai tidak diunduh (Fraunces 500/600, Plex Mono 500).
- **Cache**: `/projects/*` dan `/services/*` memakai `max-age=1 hari` + `stale-while-revalidate=7 hari`.
- **Layout shift**: tinggi Navbar konstan (`--nav-h`) di semua state; gambar punya rasio tetap.

## SEO

- **Metadata global** ada di `app/layout.tsx` (`metadataBase`, title template `%s · Nama Studio`, Open Graph, Twitter/X, robots, viewport). Isi nama, deskripsi, URL, dan keywords diambil dari `lib/data/site.ts`.
- **Metadata per halaman**: `export const generateMetadata = pageMetadata({ title, description, path })` dari `lib/seo.ts`. Helper ini mewarisi gambar OG dari layout, karena Next.js mengganti (bukan menggabung) objek `openGraph`/`twitter` milik layout.
- **Domain**: set `NEXT_PUBLIC_SITE_URL` (mis. `https://domainanda.com`) di environment deployment. Nilai ini dipakai untuk canonical, sitemap, robots, OG, dan JSON-LD.
- **Gambar share**: `app/opengraph-image.tsx` (1200×630, dibuat saat build). **Ikon**: `app/icon.svg`, `app/apple-icon.png`, `app/favicon.ico`.
- **`app/robots.ts`** dan **`app/sitemap.ts`**: sitemap otomatis dari `navItems`. Tambahkan URL `/portfolio/[slug]` hanya setelah route-nya ada.
- **JSON-LD** (Organization + WebSite) disisipkan di layout lewat `siteJsonLd()`; tanpa rating atau ulasan.
- **Semantik**: satu `<h1>` (Hero), tiap section memakai `aria-labelledby`, tahapan proses memakai `<ol>`, gambar dekoratif ber-`alt=""`, ada skip link ke `<main id="main">`.

**Ganti sebelum rilis** (ditandai TODO di `lib/data/site.ts`): nama studio, domain, email, lokasi, tautan sosial. Periksa juga alt text gambar saat placeholder diganti aset asli.

## Aksesibilitas

Target: WCAG 2.2 AA. Diperiksa dengan axe-core (0 pelanggaran di 5 halaman, 390 & 1280px), uji Tab penuh, dan pengukuran touch target.

- **Focus**: satu ring global di `app/globals.css` (`:focus-visible`, 2px `--accent`, offset 2px). Jangan dihapus. Satu-satunya pengecualian: _stretched link_ di `ServiceItem`/`ProjectShowcase`, yang cincinnya dipindah ke seluruh baris/kartu (`focus-visible:after:outline-*`), dan `<main tabIndex={-1}>` yang hanya difokus lewat skip link.
- **Kontras**: teks `--muted` 4.59:1 di `--background`, `--accent` 5.9:1, putih di atas `--accent` 6.5:1. Jika mengubah token warna, ukur ulang; `--muted` hanya selisih 0.09 dari batas 4.5:1.
- **Touch target**: semua link/tombol ≥44px di mobile (padding + margin negatif, tanpa menggeser layout). Link kartu memakai seluruh kartu sebagai area sentuh.
- **Keyboard**: skip link, urutan Tab mengikuti DOM, menu mobile = dialog modal (Esc menutup, Tab berputar termasuk tombol tutup, konten di belakang `inert`), scroller proses bisa digeser dengan panah. `scroll-padding-top` mencegah elemen fokus tertutup navbar fixed.
- **Reduced motion**: animasi masuk, scroll-reveal, delay, dan smooth scroll dimatikan saat `prefers-reduced-motion: reduce`.
- **Daftar**: `role="list"` pada daftar ber-`list-style: none` agar Safari/VoiceOver tetap membacanya sebagai daftar.
- **Form** (belum ada; halaman kontak masih placeholder): setiap input wajib punya `<label for>` yang terlihat, error lewat `aria-describedby` + `aria-invalid`, jangan hanya mengandalkan placeholder atau warna, dan pakai `autocomplete` yang sesuai. Tombol = aksi (`<button>`), link = navigasi (`<a>`/`Link`).

## Prinsip desain (hasil review)

- **Satu vokal per section.** Skala judul sengaja berbeda: Hero dan CTA terbesar; Introduction dan Services besar; Portfolio dan Process sedang (nomor dan gambar yang jadi bintang); Technology kecil dan ringan; Testimonials didominasi kutipan. Jangan menyamakan ukuran h2 antar section.
- **Satu informasi, satu tempat.** Teknologi hanya di Portfolio (per project) dan Technology (daftar); angka studio hanya di Introduction; lokasi hanya di Footer. Jangan mengulangnya di Hero, Services, atau CTA.
- **Dekorasi seperlunya.** Tanpa gradient (placeholder Hero sudah flat), tanpa kartu, radius ketat (`--radius-*`: 2 / 6 / 8px), garis tipis hanya untuk struktur (pembagi daftar, kolom proses, batas footer). Elemen yang tidak bisa diklik tidak punya efek hover.
- **Gerak hanya yang membantu.** Headline dan gambar Hero naik tipis; scroll-reveal hanya untuk gambar project, kutipan, dan panel proses.
- **Jebakan `cn()`:** `tailwind-merge` membuang `leading-*` yang ditulis SEBELUM kelas ukuran `text-[...]`. Tulis `leading-*` paling akhir.
- **Copy:** pakai bahasa yang dipakai klien (Indonesia), hindari janji generik dan angka yang tidak bisa dibuktikan (rating, "terbaik"). Semua angka di `lib/data/studio.ts` adalah placeholder.

## Catatan teknis: scroll

`globals.css` memakai `scroll-behavior: smooth`. Di Next.js 16 itu WAJIB dipasangkan dengan `data-scroll-behavior="smooth"` pada `<html>` (sudah ada di `app/layout.tsx`); tanpanya halaman baru muncul di posisi scroll lama lalu meluncur ke atas. Jangan dihapus. Tautan berhash (`/services#slug`) sengaja langsung mendarat di bagian yang dituju.

## Halaman

| Rute                | Isi                                                                                | Data                   |
| ------------------- | ---------------------------------------------------------------------------------- | ---------------------- |
| `/`                 | Homepage (8 section)                                                               | `lib/data/*`           |
| `/services`         | Lima layanan; tiap layanan ber-`id` = slug (tujuan tautan `/services#slug`)        | `lib/data/services.ts` |
| `/portfolio`        | Indeks project (daftar rapat, thumbnail dekoratif)                                 | `lib/data/projects.ts` |
| `/portfolio/[slug]` | Detail project + studi kasus; statis lewat `generateStaticParams`, slug lain = 404 | `lib/data/projects.ts` |
| `/about`            | Cerita singkat + prinsip kerja                                                     | `lib/data/about.ts`    |
| `/contact`          | Form kontak (lihat catatan) + kontak langsung                                      | `lib/data/site.ts`     |

Menambah project: tambahkan satu objek di `lib/data/projects.ts` (termasuk `serviceSlug`, `challenge`, `approach`, `outcome`) dan letakkan gambarnya di `public/projects`. Halaman detail dan sitemap ikut otomatis.

## Perlu keputusan / belum dikerjakan

- **Form kontak belum mengirim apa pun ke server.** `components/contact/ContactForm.tsx` membuka aplikasi email pengguna (`mailto:`) dengan pesan terisi. Untuk pengiriman sungguhan, ganti `onSubmit` dengan Server Action atau endpoint layanan email (mis. Resend), lengkap dengan perlindungan spam.
- **Semua teks adalah draf**: layanan (`detail`, `includes`), studi kasus project, cerita dan prinsip di `lib/data/about.ts`, serta testimoni. Ganti dengan fakta sebenarnya sebelum rilis.
- Halaman Tentang belum punya bagian tim (sengaja tidak mengarang orang).

## Halaman 404 dan error

- `app/not-found.tsx`: 404 (status HTTP 404, otomatis `noindex`).
- `app/error.tsx`: error boundary per-halaman; fokus pindah ke judul, tombol "Coba lagi" memakai prop `retry` (butuh Next ≥ 16.3), menampilkan kode referensi (`digest`). Ada TODO untuk mengirim error ke Sentry.
- `app/global-error.tsx`: cadangan bila root layout gagal; memakai style inline karena CSS/font tidak tersedia.
- Gambar OG (`app/opengraph-image.tsx`) memakai font di `assets/fonts/` (format woff, bukan woff2). Lisensi: `assets/fonts/LICENSE.md`.

## Form kontak (Resend)

- Server Action `app/contact/actions.ts` mengirim email lewat REST API Resend (tanpa dependensi tambahan). `Reply-To` diisi email pengirim, jadi cukup tekan "Balas".
- Environment (lihat `.env.example`): `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (domain harus diverifikasi di Resend), opsional `CONTACT_TO_EMAIL`. Tanpa dua yang pertama, form menampilkan galat sopan dan mencatat ke log server.
- Anti-spam: honeypot `website`, waktu isi minimum 3 detik, validasi + batas panjang di server, pembatas laju 5 kiriman/10 menit per IP. Pembatas ini hanya di memori per instance (di serverless sifatnya rem darurat). Bila spam masih lolos, tambahkan Cloudflare Turnstile atau Upstash Ratelimit.
- Pesan dikirim sebagai teks biasa, tanpa HTML.
- Data pengunjung diteruskan ke Resend: sebutkan di kebijakan privasi.
