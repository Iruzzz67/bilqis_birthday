# PROJECT PLAN — Bilqis Birthday Editorial

Status: rencana Phase 1, **menunggu persetujuan**. Belum ada kode website.
Terakhir diperbarui: 20 Desember 2026.

---

## 1. Ringkasan Konsep

Website ucapan ulang tahun berbentuk edisi mini majalah untuk **Bilqis Aini Ibrahim** (23 Desember 2026). Enam halaman dibaca berurutan: sampul, ucapan, pertanyaan utama, surat, harapan, dan penutup.

- Nada: manis, tulus, hangat, personal.
- Gaya: Editorial Romantic Minimalism. Hanya teks, tanpa foto atau ilustrasi.
- Identitas: **Deep Violet + Butter Yellow**, didukung Ivory, Lavender, Ink, dan Sand.
- Inti emosional: satu pertanyaan di halaman Story, dengan tipografi sebagai satu-satunya "gambar".
- Konten: **hanya** yang ada di master prompt. Tidak ada kenangan, cerita, durasi, atau janji tambahan.

## 2. Sumber Kebenaran Konten

Seluruh teks ada di master prompt dan akan dipindahkan apa adanya ke `src/content/birthday-content.ts`.

Teks yang **dikunci** (tidak diubah tanpa izin):
- Pesan utama: "Kamu pasti tahu kalau aku suka kamu, tapi kamu mau nggak kalau jadi pacar aku?"
- Penutup: "semogaa sehat selalu sayang." (huruf kecil di awal, "semogaa" dengan dua "a", titik di akhir)

Tidak ada informasi umur. Nama pengirim: **"fairuzzz"** (diberikan pengguna pada 20 Des 2026), dipakai sebagai tanda tangan di akhir surat.

## 3. Wireframe Enam Halaman

Notasi: `[V]` latar Deep Violet, `[I]` Ivory, `[L]` Lavender, `Y` aksen Butter Yellow. Semua teks dari master prompt.

### Halaman 01 — Cover `/` (latar [V])

```
┌──────────────────────────────────────────────┐
│ BILQIS BIRTHDAY EDITORIAL              2026  │  ← folio kecil, garis tipis di bawah
│ ──────────────────────────────────────────── │
│                                              │
│  A LITTLE SOMETHING FOR YOU   (label, Y)     │
│                                              │
│  A Day                                       │
│  Just for                                    │  ← display-xl, ivory, serif,
│  You.                                        │     "You." italic, sorot Y
│                                              │
│  Bilqis Aini Ibrahim                         │
│  23 December 2026                            │  ← tanggal di kanan bawah blok,
│                                              │     tipografi kecil elegan
│  Ada sesuatu yang ingin aku sampaikan        │
│  di hari spesial kamu.                       │
│                                              │
│  [ OPEN YOUR BIRTHDAY LETTER → ]  (Y)        │
└──────────────────────────────────────────────┘
```
- Heading rata kiri, mengambil kolom 1–9 (desktop), banyak ruang kosong di kanan.
- Pesan utama **tidak** muncul di sini.
- Animasi masuk halus (opasitas + geser 12px).

### Halaman 02 — Greeting `/greeting` (latar [I])

```
┌──────────────────────────────────────────────┐
│ 01 / A SPECIAL DAY                           │
│ ──────────────────────────────────────────── │
│                                              │
│ Happy                                        │
│ Birthday,          Selamat ulang tahun,      │
│ Bilqis.            Bilqis Aini Ibrahim.      │  ← heading kolom 1–7 (violet),
│  ▔▔▔▔▔▔ (sorot Y)                            │     isi kolom 8–11
│                    Hari ini adalah hari ...  │
│                    Semoga hari-hari kamu ... │
│                                              │
│                    Enjoy your special day!   │
│                              [ NEXT → ]      │
└──────────────────────────────────────────────┘
```
- Komposisi dua kolom asimetris. Satu sorot kuning kecil (pada "Bilqis").
- Tidak ada informasi umur.

### Halaman 03 — Story `/story` (pusat emosional)

```
┌──────────────────────────────────────────────┐
│ 02 / SOMETHING I WANT TO SAY                 │
│ ──────────────────────────────────────────── │
│ There's Something on My Mind.     (display-md)│
│ Mungkin kamu sudah tahu kalau aku suka       │
│ sama kamu. Tapi ada satu hal yang ingin aku  │
│ tanyakan secara langsung.                    │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │[V]  Kamu pasti tahu                      │ │
│ │     kalau aku suka kamu,                 │ │  ← display-xl, ivory di atas
│ │     tapi kamu mau nggak                  │ │     blok violet, line break
│ │     kalau jadi pacar aku?                │ │     disengaja, sorot Y pada
│ └──────────────────────────────────────────┘ │     "mau nggak"
│ Aku cuma ingin menyampaikan apa yang selama  │
│ ini ingin aku katakan.                       │
└──────────────────────────────────────────────┘
```
- Pesan utama adalah elemen terbesar dan paling kontras di seluruh situs.
- Satu blok violet persegi penuh (bukan kartu bulat), banyak ruang kosong di sekelilingnya.
- Tanpa dekorasi di dekat pesan. Reveal pesan berurutan per baris, pelan.
- Sorot kuning hanya pada satu frasa. Frasa mana yang disorot perlu persetujuan, karena menyangkut tekanan makna pesan inti (lihat pertanyaan 4).
- Pesan ditulis persis seperti master prompt. Pemecahan baris hanya soal tata letak, bukan perubahan kata.

### Halaman 04 — Letter `/letter` (latar [L] dengan kolom baca [I])

```
┌──────────────────────────────────────────────┐
│ 03 / A LETTER FOR YOU                        │
│ ──────────────────────────────────────────── │
│        A Note,                               │
│        Just for You.                         │
│        ┌─────────────────────────┐           │
│        │[I]  Untuk Bilqis,  (Y)  │           │  ← kolom sempit ~52ch,
│        │ Di hari ulang tahun ... │           │     serif italic/regular,
│        │ Aku ingin kamu tahu ... │           │     "kertas surat" persegi
│        │ Aku nggak tahu harus .. │           │     dengan garis sand tipis
│        │ Kamu pasti tahu kalau.. │           │
│        │ Apa pun jawaban kamu .. │           │
│        │ Happy birthday, Bilqis. │           │
│        │            — fairuzzz   │           │
│        └─────────────────────────┘           │
└──────────────────────────────────────────────┘
```
- Reveal paragraf demi paragraf saat masuk viewport.
- Seluruh isi surat harus tetap terbaca penuh tanpa animasi (reduced motion dan tanpa JS gagal-aman).
- Surat ditutup tanda tangan "fairuzzz" setelah "Happy birthday, Bilqis." (nama dari pengguna, ditulis persis seperti yang diberikan).

### Halaman 05 — Wishes `/wishes` (latar [L] dan [I] bergantian)

```
┌──────────────────────────────────────────────┐
│ 04 / WISHES FOR YOU                          │
│ ──────────────────────────────────────────── │
│ Only Good                                    │
│ Things for You.                              │
│                                              │
│     Untuk kamu, Bilqis.                      │
│                                              │
│  —  Semoga selalu sehat.                     │
│                                              │
│  —  Semoga selalu bahagia.                   │  ← baris pendek, jarak lega,
│                                              │     penanda garis kuning kecil
│  —  Semoga banyak hal baik datang ...        │     (bukan ikon), ritme
│                                              │     menurun ke kanan
│  —  Semoga apa pun yang sedang kamu ...      │
│                                              │
│  —  Dan semoga kamu selalu punya alasan ...  │
│                                              │
│  You deserve all the good things.   (Y)      │
└──────────────────────────────────────────────┘
```
- Tenang, ruang kosong besar. Tidak ada kartu berulang. Wishes ditata sebagai baris teks bergaris tipis, bukan kotak.

### Halaman 06 — Finale `/finale` (latar [V])

```
┌──────────────────────────────────────────────┐
│ 05 / UNTIL THE NEXT CHAPTER                  │
│ ──────────────────────────────────────────── │
│                                              │
│ Once Again,                                  │
│ Happy Birthday.        (display-lg, ivory)   │
│                                              │
│ For Bilqis Aini Ibrahim.                     │
│                                              │
│ semogaa sehat selalu sayang.   (serif, Y)    │
│ Happy Birthday, Bilqis.                      │
│                                              │
│ ──────────────────────────────────────────── │
│ Made with sincerity, just for you.           │
│ 23 December 2026        [ READ IT AGAIN ↺ ]  │
└──────────────────────────────────────────────┘
```
- Penutup sederhana. Kalimat penutup ditulis tepat sesuai master prompt.
- "Read It Again" kembali ke `/`.
- Transisi keluar fade pelan.

### Elemen yang muncul di semua halaman
Folio atas (nama proyek, nomor), navigasi bawah (Previous, indikator enam segmen, Next), dan music player (lihat bagian 7).

## 4. Arsitektur Komponen

Mengikuti struktur yang disarankan, dengan penyesuaian kecil (dijelaskan di bagian 9).

```
birthday-editorial/
├── public/
│   └── audio/                  ← kosong; pengguna menaruh file sendiri
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx        # kerangka tetap: folio, navigasi, player; Outlet + transisi
│   │   │   ├── Folio.tsx           # baris kecil atas
│   │   │   ├── PageNav.tsx         # prev / indikator / next + navigasi keyboard
│   │   │   ├── PageFrame.tsx       # grid 12/8/4 kolom dan padding halaman
│   │   │   └── SkipLink.tsx
│   │   ├── typography/
│   │   │   ├── Eyebrow.tsx
│   │   │   ├── Heading.tsx         # display-xl/lg/md
│   │   │   ├── Prose.tsx           # paragraf dengan lebar baca terkontrol
│   │   │   └── Highlight.tsx       # sorot kuning di belakang kata
│   │   ├── animation/
│   │   │   ├── PageTransition.tsx  # AnimatePresence untuk pergantian rute
│   │   │   ├── Reveal.tsx          # reveal heading/paragraf (hormati reduced motion)
│   │   │   └── motion-config.ts    # durasi, easing, varian bersama
│   │   ├── music/
│   │   │   ├── MusicProvider.tsx   # satu elemen audio di level root + state
│   │   │   ├── MusicPlayer.tsx     # UI player minimalis
│   │   │   └── useMusic.ts
│   │   └── ui/
│   │       └── Button.tsx          # primary (kuning) dan secondary (garis bawah)
│   ├── pages/
│   │   ├── Cover.tsx
│   │   ├── Greeting.tsx
│   │   ├── Story.tsx
│   │   ├── Letter.tsx
│   │   ├── Wishes.tsx
│   │   └── Finale.tsx
│   ├── content/
│   │   └── birthday-content.ts     # SATU-SATUNYA tempat teks personal
│   ├── config/
│   │   └── pages.ts                # urutan, route, judul dokumen, nomor halaman
│   ├── hooks/
│   │   ├── usePageNavigation.ts    # prev/next dari urutan pages.ts
│   │   └── useReducedMotionSafe.ts
│   ├── styles/
│   │   ├── tokens.css              # token warna, tipografi, spacing, motion
│   │   └── index.css               # Tailwind + font + base
│   ├── App.tsx                     # router + provider
│   └── main.tsx
├── docs/
├── index.html
├── package.json
└── README.md                       # termasuk cara mengedit konten (Phase 6)
```

Prinsip:
- `AppShell` dan `MusicProvider` berada **di atas** rute, sehingga audio tidak ter-unmount saat pindah halaman.
- Halaman hanya menyusun komponen tipografi dan membaca teks dari `birthday-content.ts`. Tidak ada teks personal atau nilai heks di komponen.
- `config/pages.ts` adalah satu sumber untuk urutan, route, nomor, dan judul, supaya navigasi, folio, dan sitemap konsisten.

### Bentuk file konten (rencana)

```ts
export const content = {
  recipientName: "Bilqis Aini Ibrahim",
  senderName: "fairuzzz",
  birthdayDate: "23 December 2026",
  tone: "Sweet, sincere, warm, personal",
  mainMessage: "Kamu pasti tahu kalau aku suka kamu, tapi kamu mau nggak kalau jadi pacar aku?",
  greetingContent: { /* eyebrow, heading, paragraf */ },
  letterContent:   { /* eyebrow, heading, salutation, paragraf */ },
  wishesContent:   { /* eyebrow, heading, intro, baris, closingLine */ },
  closingMessage: "semogaa sehat selalu sayang.",
  musicTitle: "Glorious Time", // ejaan dikonfirmasi pengguna
  musicArtist: "The Adams",
  audioSrc: "/audio/birthday-track.mp3",
} as const;
```
Field minimal sesuai master prompt. Teks Cover, Story, dan Finale juga masuk file ini.

## 5. Rencana Navigasi

Lihat `SITEMAP.md`. Ringkas: enam rute linear, Previous/Next, indikator enam segmen, panah keyboard, bilah bawah tipis di mobile, fokus dipindah ke heading setelah pergantian halaman, dan fallback hosting ke `index.html`.

## 6. Rencana Animasi (Motion for React)

| Animasi | Rincian | Durasi |
|---|---|---|
| Transisi halaman | Fade + geser vertikal 12px lewat `AnimatePresence`, keluar lalu masuk | 300ms (masuk), 200ms (keluar) |
| Reveal heading | Opasitas 0→1 + geser 12–16px. Tanpa animasi per huruf. | 500ms |
| Reveal surat | Paragraf muncul bergantian saat masuk viewport, jeda 120–180ms. Total waktu tunggu kecil. | 400ms per paragraf |
| Reveal pesan utama | Per baris, lebih pelan dan sekali saja | 500ms per baris, jeda 200ms |
| Garis bawah navigasi | Segmen aktif bergeser halus (layout animation) | 300ms |
| Indikator musik | Tiga batang kecil kuning naik-turun hanya saat memutar; berhenti total saat jeda | looping hanya saat play |
| Hover/tekan tombol | Perubahan warna dan geser 2px | 150ms |
| Fade-out Finale | Pudar pelan saat keluar | 500ms |

Reduced motion:
- Mengikuti `prefers-reduced-motion` lewat pengaturan Motion (`MotionConfig` dengan `reducedMotion="user"`) dan hook bila perlu. **Sintaks dan perilaku tepatnya akan diverifikasi ke dokumentasi Motion versi terpasang sebelum dipakai.**
- Dalam mode ini: tidak ada pergeseran dan tidak ada loop. Perubahan hanya cross-fade singkat atau instan. Indikator musik menjadi statis.
- Semua konten tetap terlihat tanpa animasi. Tidak ada informasi yang hanya muncul lewat animasi.
- Tanpa kedipan, tanpa strobing, tanpa glow.

## 7. Rencana Music Player

Lagu: **Glorious Time / The Adams** (ejaan dikonfirmasi pengguna: "Glourius" di master prompt adalah salah ketik).

### Perilaku
- **Tanpa autoplay.** Audio hanya mulai setelah pengguna menekan tombol.
- Satu elemen audio di `MusicProvider` pada level root, sehingga musik berlanjut antar halaman.
- Play/Pause, kontrol volume (slider kecil, opsional), loop aktif secara default (bisa diubah).
- `play()` mengembalikan promise yang bisa ditolak browser. Kegagalan ditangani tanpa error di konsol.

### Teks status (sesuai master prompt)
| Keadaan | Teks |
|---|---|
| Awal | A song for this little moment. |
| Memutar | Now Playing |
| Jeda | Music Paused |
| File tidak ada | Teks netral "Music unavailable" (disetujui pengguna; teks baru di luar master prompt) |

### Jika file audio belum ada
- Player tetap tampil dengan status unavailable dan tombol play dinonaktifkan (`aria-disabled`).
- Deteksi lewat event `error` pada elemen audio, **bukan** lewat pengecekan HTTP. Alasan: dengan fallback SPA, hosting bisa mengembalikan `index.html` berstatus 200 untuk file yang tidak ada, sehingga pengecekan status akan salah.
- Tidak ada file atau URL palsu. `audioSrc` menunjuk lokasi yang disepakati (`/audio/birthday-track.mp3`) dan file ditambahkan kemudian oleh pengguna.

### Tampilan
- Panel kecil persegi di pojok bawah (mobile: menyatu dengan bilah navigasi), latar Deep Violet, teks ivory, indikator batang kuning saat memutar.
- Judul lagu dan artis dalam label kecil. Tidak ada visual cover album, waveform, atau progress bar bergaya aplikasi streaming.
- Tidak menutupi teks. Pada layar kecil dapat dilipat menjadi tombol play/pause saja.
- Semua kontrol punya label aksesibel dan target sentuh ≥ 44px.

### Hak penggunaan
- Aku tidak mengunduh atau menyertakan audio. Pengguna menyediakan file sendiri yang memang boleh digunakan, dan menaruhnya di `public/audio/birthday-track.mp3`.
- Perlu dipertimbangkan: bila situs dipublikasikan di URL publik, lagu berhak cipta di dalamnya bisa bermasalah. Pilihan yang lebih aman dijelaskan di Kendala.

## 8. Daftar Dependensi

Versi terbaru berdasarkan `npm view` pada 20 Des 2026 (lihat `ENVIRONMENT_NOTES.md`). Akan dipin saat Phase 2 setelah kompatibilitas dicek.

| Paket | Jenis | Alasan |
|---|---|---|
| react, react-dom | runtime | Wajib (master prompt) |
| react-router | runtime | Routing. Versi 7+ menyatukan paket; **nama paket dan impor akan dicek di dokumentasi sebelum dipasang.** |
| motion | runtime | Animasi (master prompt). Impor dari `motion/react`. |
| lucide-react | runtime | Ikon fungsional (panah, play, pause, volume) |
| @fontsource/cormorant-garamond | runtime | Font display self-hosted |
| @fontsource/dm-sans | runtime | Font body self-hosted |
| vite, @vitejs/plugin-react | dev | Build dan dev server |
| typescript | dev | Tipe |
| tailwindcss, @tailwindcss/vite | dev | Styling |
| @types/react, @types/react-dom | dev | Tipe |
| playwright (opsional) | dev | Pengujian browser di Phase 5, hanya bila terbukti berjalan |

Tidak ada dependensi lain (tanpa UI kit, tanpa library audio, tanpa state manager).

## 9. Penyesuaian dari Struktur yang Disarankan

Penyimpangan kecil dari struktur master prompt, semuanya dengan alasan teknis:
1. `components/ui/Button.tsx` ditambahkan. Tombol dipakai di beberapa halaman dan perlu satu implementasi.
2. `config/pages.ts` ditambahkan sebagai sumber tunggal urutan halaman.
3. ENVIRONMENT_NOTES.md ditaruh di `docs/` bersama dokumen perencanaan lain (master prompt tidak menyebut lokasi). Mudah dipindahkan bila ingin di root.

## 10. Jadwal

Hari ini Minggu 20 Des (malam), ulang tahun Rabu 23 Des. Ada sekitar tiga hari. Usulan:

| Waktu | Isi |
|---|---|
| 20 Des (malam) | Persetujuan rencana ini |
| 21 Des | Phase 2 (fondasi), 3 (halaman), 4 (animasi dan musik) |
| 22 Des | Phase 5 (QA) dan Phase 6 (deploy), isi final dan file audio |
| 23 Des | Cadangan waktu dan hari-H |

Sempit tetapi layak, dengan syarat keputusan di bagian 11 dijawab cepat. Phase tetap berurutan dan tidak digabung agar tidak ada yang dilewati.

## 11. Pertanyaan untuk Pengguna (sudah dijawab, ringkasan di bagian 14)

1. **Teks tombol Cover.** Master prompt menyebut "Open Your Birthday Letter" sebagai tombol utama dan "Mulai Baca" sebagai alternatif. Aku rencanakan memakai "Open Your Birthday Letter" dan menyimpan "Mulai Baca" di file konten. Setuju?
2. **Ejaan lagu.** Pencarian menemukan entri berjudul "Glorious Time" untuk artis "The Adams" di Last.fm, tetapi halamannya tidak bisa kubuka untuk memastikan detailnya. "Glourius" kemungkinan salah ketik, tetapi belum terkonfirmasi. Tolong cek ejaan di lagu atau layanan musik yang kamu pakai. Sampai ada jawaban, metadata memakai "Glorious Time" (bukan mengganti lagunya) dan kutandai sementara.
3. **File audio dan hak pakai.** Kamu perlu menyediakan MP3-nya. Kalau situs akan dibuka lewat link publik, pertimbangkan tautan yang tidak dicari orang lain dan perlindungan sederhana, atau minta aku menyiapkan opsi musik sebagai file lokal saja. Mau diarahkan ke mana?
4. **Sorot kuning di pesan utama.** Aku usulkan menyorot "mau nggak". Alternatifnya "suka kamu". Mana yang kamu mau? Kata-katanya sendiri tidak berubah.
5. **noindex.** Aku rencanakan `noindex` supaya situs tidak muncul di Google. Setuju?
6. **Nama pengirim.** Master prompt tidak memberi nama pengirim, jadi surat tanpa tanda tangan. Mau ditambahkan, dan kalau ya, nama apa?
7. **Teks "Music unavailable".** Satu teks baru untuk kondisi file belum ada. Setuju?
8. **Deployment.** Rencana awal Vercel (sudah ada tool-nya di sesi ini, tetapi belum ada akun atau project yang kukonfirmasi). Ada hosting lain yang kamu inginkan?

## 12. Kendala dan Asumsi

**Kendala**
- Tidak ada Hermes dan tidak ada Context7 langsung. Verifikasi API memakai dokumentasi resmi lewat web (lihat `ENVIRONMENT_NOTES.md`).
- Pengujian browser lewat Playwright dan Chrome yang ada belum dicoba. Bila gagal, kulaporkan apa adanya.
- Sesi ini bukan Android/Termux, jadi hasil tes di sini belum mewakili perangkat targetmu.
- Versi paket terbaru jauh di atas yang lazim dikenal (mis. TypeScript 7, React Router 8). API-nya wajib dicek sebelum implementasi, bukan diasumsikan.
- Waktu sampai ulang tahun sempit.
- Audio belum ada.

**Asumsi (bisa diubah)**
- Bahasa teks tetap seperti master prompt (campuran Indonesia dan Inggris), tanpa terjemahan tambahan.
- Hanya satu bahasa antarmuka, tanpa tombol ganti bahasa.
- Tanpa analytics, tanpa cookie, tanpa pelacak.
- Pengujian akan mencakup lebar 320, 375, 768, dan 1280px.

**Yang tidak akan dilakukan**
- Mengarang konten apa pun di luar master prompt.
- Mengunduh atau menyertakan audio.
- Mengklaim deploy, tes, atau fitur berhasil sebelum benar-benar diverifikasi.

## 13. Kriteria Selesai Phase 1

- [x] ENVIRONMENT_NOTES.md
- [x] PROJECT_PLAN.md
- [x] DESIGN_SYSTEM.md
- [x] SITEMAP.md
- [ ] **Persetujuan akhir pengguna untuk mulai Phase 2** (menunggu konfirmasi eksplisit)

## 14. Keputusan Pengguna (20 Des 2026, 21:29)

| # | Topik | Keputusan | Status |
|---|---|---|---|
| 1 | Judul lagu | "Glorious Time" (The Adams). "Glourius" salah ketik. | Final |
| 2 | File audio | Pengguna menambahkan sendiri ke `public/audio/birthday-track.mp3` | Final |
| 3 | Teks tombol Cover | Pengguna meminta saran. Rekomendasi: "Open Your Birthday Letter". "Mulai Baca" disimpan di file konten. | Dikonfirmasi pengguna ("lanjut", 21 Des 2026) |
| 4 | Sorot kuning pesan utama | Diserahkan ke perancang. Dipilih "mau nggak". | Final |
| 5 | Nama pengirim | "fairuzzz", sebagai tanda tangan di akhir surat | Final |
| 6 | noindex | Pengguna meminta saran. Rekomendasi: pakai noindex. | Dikonfirmasi pengguna ("lanjut", 21 Des 2026) |
| 7 | Teks "Music unavailable" | Disetujui | Final |
| 8 | Hosting | Vercel saja | Final |

## 15. Log Phase 2 — Fondasi Proyek (20 Des 2026)

**API diverifikasi ke dokumentasi resmi sebelum dipakai:**
- Vite 8: `npm create vite@latest -- --template react-ts`; Node `^20.19 || >=22.12` (terpasang v22.23.5).
- Tailwind v4.3: plugin `@tailwindcss/vite`, satu baris `@import "tailwindcss"`, token lewat `@theme`, reset palet lewat `--color-*: initial`.
- Motion: impor dari `motion/react`; `MotionConfig reducedMotion="user"` menonaktifkan animasi transform dan layout, sedangkan opasitas tetap berjalan. (Halaman aksesibilitas Motion masih memakai impor `framer-motion` di contohnya; halaman MotionConfig memakai `motion/react`. Dipakai `motion/react`.)
- React Router: `BrowserRouter`, `Routes`, `Route`, `Link` diimpor dari paket `react-router`.

**Dibuat:** `package.json`, `vite.config.ts`, `index.html` (noindex), `public/favicon.svg`, `src/styles/{tokens,index}.css`, `src/content/birthday-content.ts`, `src/config/pages.ts`, `src/hooks/usePageNavigation.ts`, `src/lib/cn.ts`, `src/components/layout/{AppShell,Folio,PageFrame,PageNav,SkipLink}.tsx`, `src/components/ui/Button.tsx`, `src/pages/{Cover,Greeting,Story,Letter,Wishes,Finale}.tsx` (struktur dasar), `src/App.tsx`, `src/main.tsx`.

**Catatan insiden:** saat Phase 2 dimulai, folder proyek ternyata sudah berisi `node_modules/` dan `package-lock.json` bertanggal 21:30 yang bukan dari perintahku (dependensinya sama dengan rencana). `package.json` aslinya tertimpa salinan scaffold, lalu dipulihkan dari daftar dependensi di lockfile. Tidak ada data yang hilang. `oxlint` dari template tidak dipakai (bukan dependensi yang diperlukan).

**Diverifikasi (dijalankan, bukan diasumsikan):**
- `npm run build` (tsc + vite build) lolos; JS 272 kB (86,7 kB gzip), CSS 15,5 kB (4,2 kB gzip).
- CSS hasil build hanya memuat enam warna brand; semua kelas token kustom terbentuk.
- Playwright + Chrome: 6 route × 4 lebar (320, 375, 768, 1280) dimuat tanpa error atau peringatan konsol dan tanpa overflow horizontal.
- Klik CTA Cover → `/greeting`; panah kanan/kiri berpindah halaman; fokus pindah ke heading; refresh `/letter` tetap di `/letter`; route tak dikenal → `/`; Finale tanpa tombol Next; "Read It Again" → `/`.
- Teks pesan utama di DOM sama persis dengan master prompt.
- `npm audit`: 0 kerentanan.

**Belum diverifikasi / ditunda:** fallback SPA di hosting (Phase 6, uji di Vercel sungguhan), kontras dengan alat (Phase 5), keyboard Tab penuh dan reduced motion (Phase 4–5), tampilan di perangkat nyata.

**Catatan untuk Phase 3:** di lebar 320px, kata "tahu" pada pesan utama jatuh sendirian di baris baru; ukuran huruf atau pemecahan baris perlu disetel. Halaman saat ini baru struktur dasar, belum komposisi editorial final.

## 16. Log Phase 3 — Implementasi Halaman (21 Des 2026)

**Dibuat/diubah:** `src/components/typography/{Eyebrow,Heading,Highlight}.tsx` (baru); `PageFrame.tsx` (opsi `align`); keenam file di `src/pages/` ditulis ulang dengan komposisi editorial; `birthday-content.ts` ditambah `headingLines`, `headingHighlight`, `closingHighlight` plus penjaga development untuk pemecahan baris. `Prose.tsx` dari rencana awal tidak dibuat (tidak diperlukan; paragraf memakai kelas langsung).

**Komposisi:** Cover (violet, heading tiga baris dengan sorot "You.", penerima dan tanggal di kanan bawah) · Greeting (ivory, heading kiri, teks di kolom sempit kanan yang lebih rendah, sorot "Bilqis.") · Story (blok violet persegi berisi pesan utama, sorot "mau nggak") · Letter (lavender dengan "kertas" ivory, pertanyaan utama bergaris kuning di kiri, tanda tangan "fairuzzz") · Wishes (lima baris bergeser ke kanan, lalu pita ivory untuk kalimat penutup dengan sorot "good things") · Finale (violet, kalimat penutup kuning besar, tombol Read It Again).

**Temuan dan perbaikan selama pemeriksaan:**
1. Blok sorot kuning terlalu tinggi dan menabrak ekor huruf "J" di baris atas Cover. Diperbaiki dengan pita kuning datar berbatas keras (14%–90% tinggi kotak).
2. Perbaikan itu sempat memunculkan garis kuning neon (#FFFF00) di tepi sorot, karena `<mark>` punya latar bawaan browser. Diperbaiki dengan `bg-transparent`.
3. Heading Cover di mobile terlalu kecil; kini satu baris per kata dan 4rem di layar sempit.
4. Di 320px, frasa sorot "mau nggak" terpecah ke dua baris dan ada kata yatim; diperbaiki dengan `whitespace-nowrap` dan huruf pesan utama 2rem pada layar ≤360px.

**Diverifikasi (dijalankan):** build lolos; 6 halaman × 4 lebar (320, 375, 768, 1280) tanpa overflow horizontal, tanpa elemen melewati tepi layar, tanpa error atau peringatan konsol; tangkapan layar tiap halaman diperiksa visual (desktop dan mobile). Teks terkunci di DOM: pesan utama (Story dan Letter), penutup "semogaa sehat selalu sayang.", tanda tangan "fairuzzz", dan kalimat penutup Wishes semuanya cocok. Tes interaksi Phase 2 diulang dan tetap lolos.

**Catatan tes:** pengecekan tanggal lewat `innerText` sempat melaporkan salah karena gaya huruf kapital CSS; diverifikasi ulang lewat `textContent` dan teksnya benar ("23 December 2026").

**Belum dikerjakan (fase berikutnya):** semua animasi dan reduced motion (Phase 4), music player (Phase 4), pengujian kontras dengan alat, Tab/fokus penuh, tablet 768px untuk semua halaman secara visual (hanya Story yang dilihat), dan perangkat nyata (Phase 5).

---

## 17. Log Phase 4 — Animasi dan Music Player (21 Des 2026)

**Dibuat:** `src/components/animation/{motion-config.ts,Reveal.tsx,PageTransition.tsx}`, `src/components/music/{MusicContext.ts,MusicProvider.tsx,MusicPlayer.tsx,useMusic.ts}`.
**Diubah:** `main.tsx` (MotionConfig `reducedMotion="user"`, MusicProvider di atas router), `AppShell.tsx`, `PageNav.tsx`, `Heading.tsx`, `config/pages.ts` (`pageForPath`), dan keenam file di `src/pages/`.
**Tidak ada file audio** yang dibuat atau diunduh. `public/audio/` masih kosong; pengguna akan menambahkan `birthday-track.mp3` sendiri.

**Animasi:**
- Transisi halaman: fade dan geser vertikal tipis (masuk 0,3 dtk, keluar 0,2 dtk), `AnimatePresence mode="wait"`. Warna latar kerangka mengikuti halaman yang sedang tampil (bukan route tujuan), supaya teks ivory tidak muncul di latar ivory saat halaman lama memudar.
- Heading reveal (opasitas + naik 14px), `Reveal` per blok/paragraf (Letter, Wishes, supporting text), pesan utama di Story muncul baris demi baris (opasitas saja, karena span inline tidak bisa bertransformasi di layar sempit).
- Indikator halaman aktif meluncur antar segmen (`layoutId`).
- Reduced motion: `MotionConfig reducedMotion="user"` ditambah `useReducedMotion` di komponen kustom. Fade dipersingkat jadi 0,2 dtk, tanpa jeda, tanpa pergeseran, indikator musik statis.
- Setelah halaman baru tampil: gulir ke atas dan fokus pindah ke h1.

**Music player:** satu elemen `<audio>` di provider di atas router (tidak ter-unmount saat pindah halaman), `loop`, volume awal 0,8, **tanpa autoplay** (hanya `play()` dari klik pengguna). Status selalu berupa teks (`role="status"`): "A song for this little moment." / "Now Playing" / "Music Paused" / "Music unavailable". Ketidaktersediaan dideteksi lewat event `error` elemen audio, bukan cek HTTP, karena fallback SPA bisa mengembalikan `index.html` dengan status 200 untuk file yang tidak ada.

**Temuan dan perbaikan selama pengujian:**
1. **Panah cepat kehilangan satu tekanan.** Handler keyboard memakai `next`/`prev` dari closure render, jadi dua tekanan ArrowRight sebelum React render ulang sama-sama menuju halaman berikutnya dari halaman lama. Diperbaiki dengan ref posisi yang diperbarui saat ditekan.
2. **Player dan tombol Next berada di bawah lipatan** di semua ukuran layar umum (tinggi dokumen Cover ~980px bahkan di 1920×950), sehingga kontrol musik tidak terlihat tanpa menggulir. Diperbaiki: player + navigasi dijadikan satu blok `sticky bottom-0` dengan `bg-inherit`. Pada layar pendek (tinggi < 560px, mis. HP landscape) blok tidak menempel supaya isi tidak terhimpit. Perubahan ini keputusan desain saya selama Phase 4; mudah dibatalkan dengan menghapus kelas `sticky` di `AppShell.tsx`.
3. Di 320px teks status player terpotong ("…mome…"). Ikon equalizer disembunyikan di lebar < 360px.

**Diverifikasi (dijalankan, Playwright + Chrome for Testing 158):** 45 pemeriksaan Phase 4 lulus, 0 gagal. Mencakup: tanpa autoplay (dengan dan tanpa file); status dan teks tiap kondisi; tombol `aria-disabled` dan slider tersembunyi saat file tidak ada; play/pause; musik tetap berjalan dengan elemen audio yang sama melewati keenam halaman; volume; panah di slider tidak berpindah halaman; transisi (latar tidak berganti di tengah fade, fokus ke h1, judul dokumen, gulir ke atas); navigasi cepat; reduced motion (isi penuh, tanpa transform, equalizer statis); reveal saat digulir di gerak normal (Letter dan Wishes: paragraf bawah mulai 0 lalu menjadi 1); tanpa overflow horizontal di 320/375/768 dengan player tampil; player dan Next terlihat di 1366×650, 1280×720, 1920×950, 375×667, 320×568; tanpa error atau peringatan konsol. Regresi Phase 2 dan 3 diulang dan tetap lolos. `npm audit`: 0 kerentanan.

**Batasan pengujian yang jujur:**
- Pemutaran memakai nada sinus sintetis yang disajikan lewat intersepsi jaringan Playwright di dalam tes (bukan file di proyek). **Lagu asli belum pernah diputar**, karena file-nya belum ada. Yang belum terbukti: format dan ukuran MP3 pengguna, serta pemutaran di iOS Safari (yang punya aturan autoplay dan volume sendiri; slider volume memang tersembunyi di bawah 640px dan iOS mengabaikan `volume`).
- Skrip tes `shots.mjs` memberi "false" pada tanggal karena membaca `innerText` yang sudah huruf kapital; tanggal sudah diverifikasi benar lewat `textContent`.
- Belum diuji di perangkat sungguhan. Kontras belum diukur dengan alat (Phase 5).
- Eyebrow Finale bertuliskan "05 /" padahal halaman ke-6: sesuai master prompt (penomoran 01–05 mulai dari Greeting), jadi tidak diubah.

**Belum dikerjakan:** Phase 5 (QA: kontras dengan alat, uji Tab menyeluruh, tablet 768px semua halaman secara visual, perangkat nyata) dan Phase 6 (Vercel: `vercel.json` rewrite SPA, README, deploy).

---

## 18. Log Phase 5 — QA (21 Des 2026)

**Diubah:** `src/styles/index.css` (`scroll-padding-bottom: 8.5rem`), `AppShell.tsx` (`<main tabIndex={-1} outline-none>`), `PageFrame.tsx` (padding vertikal Cover/Finale dipadatkan di layar lebar-pendek), `pages/Cover.tsx` (ukuran heading dibatasi `11.5dvh` di desktop, jarak blok bawah dikurangi).

**Kontras (diukur dengan skrip, bukan perkiraan):** walk DOM di 6 halaman × lebar 1280 dan 375, rasio WCAG tiap teks terhadap latar efektif (termasuk opasitas dan sorot kuning). 116 teks, **116 lulus, 0 gagal**. Rasio terendah **9,32:1** (kuning di atas violet), di atas syarat AA (4,5 / 3) dan AAA (7). Pengukuran pertama sempat melaporkan 9 "gagal" dengan opasitas 0; itu teks di bawah layar yang belum ter-reveal saat diukur, bukan masalah warna. Skrip diperbaiki dengan menggulir halaman dulu.

**Keyboard dan fokus:** 10 titik fokus per halaman (skip link, isi, player, 6 segmen, Previous/Next), semuanya punya outline ≥2px berkontras ≥3:1 terhadap latar, di 1280 dan 375. Tidak ada jebakan keyboard. Tidak ada error atau peringatan konsol.

**Temuan dan perbaikan:**
1. **Skip link tidak memindahkan fokus**: `<main>` tidak dapat menerima fokus, sehingga fokus tetap di `body` setelah Enter. Diperbaiki dengan `tabIndex={-1}`.
2. **Elemen fokus bisa tertutup bar bawah yang menempel** (akibat perubahan sticky di Phase 4). Diperbaiki dengan `scroll-padding-bottom`.
3. **Tombol Cover berada di balik bar saat halaman pertama dibuka** di laptop (Cover ~950px tinggi). Cover dipadatkan: tombol kini di atas bar di 1280×720, 1440×780, 1920×950, 1024×768, 375×667, 390×780.

**Tablet 768px:** keenam halaman diperiksa visual (tangkapan layar gabungan), tanpa overflow horizontal.

**Regresi pada build akhir:** 45/45 uji Phase 4, uji sticky di 6 ukuran layar, smoke Phase 2, tangkapan Phase 3 (teks terkunci utuh), semuanya lulus. Hanya 6 warna brand di CSS hasil build.

**Catatan tes:** dua pemeriksaan "jebakan fokus" di Wishes sempat gagal karena skrip mencari fokus keluar dari dokumen; di halaman itu fokus berputar kembali ke awal, yang juga perilaku normal. Bukan bug.

**Batasan yang jujur:**
- Di jendela sangat pendek (~650px tinggi, mis. 1366×650) tombol Cover masih sekitar 39px di balik bar saat pertama dibuka; cukup menggulir sedikit, dan fokus keyboard sudah aman.
- Tombol "Read It Again" di Finale berada di bawah lipatan di layar pendek; Finale memang dirancang untuk digulir.
- Belum diuji di perangkat sungguhan (terutama iOS Safari), pembaca layar sungguhan (VoiceOver/TalkBack), dan lagu asli (file belum ada).
- Tidak ada pengujian performa (Lighthouse) di fase ini.

**Berikutnya:** Phase 6 — `vercel.json` (rewrite SPA agar refresh di `/letter` dst. tidak 404), README (cara mengganti teks dan lagu), deploy ke Vercel dan verifikasi pasca-deploy.

---

## 19. Log Phase 6 — Deployment (21 Des 2026)

**Dibuat/diubah:** `vercel.json` (baru), `README.md` (baru), `package.json` (versi dependensi dipin persis, `engines.node >=22`), `public/audio/birthday-track.mp3` (baru, dari file pengguna).

**Lagu:** file kiriman pengguna ternyata berkode AAC walau berekstensi `.mp3` (289 dtk). Dibuat salinan MP3 asli (libmp3lame, 128 kbps, 44,1 kHz stereo) yang **dimulai dari menit 1:24**, dengan fade-in 0,4 dtk agar tidak ada bunyi klik di titik potong: durasi 205,4 dtk (3:25), 3,3 MB. File asli tidak diubah. Loop kembali ke awal potongan (1:24 lagu asli), bukan 0:00. Diuji di Chrome dengan file ASLI (bukan nada tes): memutar, bertahan saat pindah halaman, loop, jeda, konsol bersih.

**Vercel:** proyek `bilqis-letter-1223` di tim `iruzzz67s-projects` (paket Hobby), framework Vite, deployment produksi `dpl_ENtojb8qapMfyFPBUgZEu2pMYE39`, status READY, alias `bilqis-letter-1223.vercel.app`. Proteksi SSO dan password dimatikan (diverifikasi lewat `get_project`) supaya Bilqis bisa membuka tanpa akun. Nama proyek sengaja tidak langsung "bilqis-birthday" supaya tidak mudah ditebak; ini bukan pengaman sungguhan.

**Cara deploy dan batasannya:** CLI `vercel` tidak ada dan token GitHub di sesi tidak valid, jadi deploy lewat konektor Vercel dengan isi file ditulis inline (38 file sumber). **File MP3 tidak bisa dikirim lewat jalur ini** (3,3 MB menjadi ~4,4 juta karakter base64), sehingga deployment pertama **tanpa lagu**. `package-lock.json` tidak ikut (63 KB); versi dependensi langsung dipin persis sebagai gantinya.

**Diverifikasi:**
- Status READY; `/` dan `/letter` mengembalikan HTML situs (200), jadi refresh di halaman dalam aman; header `X-Robots-Tag: noindex, nofollow`, `Referrer-Policy`, `X-Content-Type-Options` aktif; `/audio/birthday-track.mp3` memberi 404 sungguhan (diambil lewat konektor Vercel, karena shell tidak boleh menjangkau `vercel.app`).
- SHA-1 ke-38 file sumber di Vercel identik dengan file lokal.
- Hash aset build Vercel (`index-CeCavrSO.js`, `index-C4NGDnzw.css`) **identik** dengan build bersih tanpa lockfile yang saya buat sendiri. Seluruh suite uji dijalankan terhadap build itu: 45/45 Phase 4, uji viewport/bar sticky, smoke, kontras 116/116 (terendah 9,32:1), keyboard 48/50 (dua sisanya kriteria tes "putaran fokus" di Wishes, bukan bug).

**Belum diverifikasi:** halaman online belum dibuka di browser sungguhan dari luar (shell tidak boleh menjangkau `vercel.app`); yang diuji adalah build identik secara lokal. Node yang dipakai Vercel tidak terkonfirmasi (diminta 22.x; setelan proyek menunjukkan 26.x, build tetap menghasilkan hash identik dengan build lokal Node 22). Pemutaran di iOS Safari dan perangkat sungguhan belum diuji.

**Temuan untuk deploy berikutnya:** aturan `Cache-Control: max-age=86400` untuk `/audio/*` di `vercel.json` ikut diterapkan ke respons 404 (file belum ada), sehingga browser yang membuka situs sebelum lagu terpasang bisa menyimpan "tidak ada" selama sehari. Aturan itu harus dihapus pada deploy berikutnya (disatukan dengan pemasangan lagu).

### Lanjutan 22 Des 2026 — lagu dipasang lewat Vercel Blob

- Pengguna memilih jalur dashboard. Dibuat Blob store publik `bilqis-audio` (`store_8wr3FEY275ad3enm`, wilayah iad1); pengguna mengunggah `birthday-track.mp3` (potongan 1:24) lewat dashboard, store terhubung ke proyek. URL: `https://8wr3fey275ad3enm.public.blob.vercel-storage.com/birthday-track.mp3`. Store tercatat 1 file, 3.293.513 byte.
- `audioSrc` di `birthday-content.ts` diubah ke URL Blob; aturan `Cache-Control` untuk `/audio/*` di `vercel.json` dihapus (agar 404 lama tidak ter-cache). Hanya dua file berubah; 36 file lain direferensikan lewat SHA-1 pada deployment ulang.
- Deployment produksi `dpl_9dCh8sdSTd7jDsSJngW1qJW5WUzC`, READY. Pengguna mengganti domain proyek menjadi **bilqis-birthday17.vercel.app** (alias lama `bilqis-letter-1223.vercel.app` tidak lagi aktif). `/letter` di domain baru mengembalikan 200 dengan header `X-Robots-Tag: noindex, nofollow`. Proteksi SSO/password tetap mati.
- Diverifikasi: hash aset build Vercel (`index-DNJqrYer.js`, `index-C4NGDnzw.css`) identik dengan build bersih tanpa lockfile buatan saya; bundle berisi URL Blob dan tidak lagi mereferensikan `/audio/`. Uji kabel dengan Chrome: situs meminta URL Blob, memutar (durasi 205,42 dtk, status "Now Playing"), konsol bersih. Pada uji itu isi file disajikan dari salinan lokal lewat intersepsi karena jaringan saya tidak boleh menjangkau host Blob.
- **Belum diverifikasi:** bahwa host Blob benar-benar menyajikan file itu dengan `Content-Type: audio/mpeg` dan dukungan range; bahwa awal lagu terdengar pas di 1:24 di perangkat nyata; pemutaran di iOS Safari. File di Blob (3.293.513 byte) sedikit lebih besar dari file lokal (3.287.711 byte); selisih ~5,8 KB belum dijelaskan, kemungkinan metadata atau pembungkus dari dashboard.

## Lanjutan 22–23 Des 2026 — perubahan atas permintaan pengguna

- Lagu diganti ke "Hanya UntukMu" oleh Ten2Five (Vercel Blob, diputar dari awal). Format file belum diverifikasi di perangkat nyata.
- Foto Bilqis ditambahkan di halaman Greeting (dipotong 4:5, WebP, dihosting di Vercel Blob). Ini menyimpang dari aturan master prompt "tanpa foto"; keputusan pengguna.
- Kalimat pengantar "Karena ini hari spesial kamu, aku punya sesuatu yang menurutku spesial." ditambahkan (Story dan Letter); kalimat "Mungkin kamu sudah tahu…" dihapus dari Story.
- Pertanyaan utama dipindah dari Story dan Letter ke slide terakhir (Finale) supaya jadi kejutan. Teks pertanyaan tidak diubah.
- Musik mulai diputar saat tombol "Open Your Birthday Letter" di Cover diklik (klik pengguna, bukan autoplay otomatis; browser memblokir autoplay tanpa interaksi).
- Kode diunggah ke GitHub: Iruzzz67/bilqis_birthday (repo publik).

### Lanjutan 23 Des 2026 — urutan halaman, foto, autoplay (atas permintaan pengguna)

- **Urutan halaman** kini: Cover, Greeting, Letter, Story, Wishes, Finale (Story dipindah ke urutan ke-4 supaya pertanyaan di slide akhir tetap jadi kejutan). Penomoran eyebrow disesuaikan (01 Greeting, 02 Letter, 03 Story, 04 Wishes, 05 Finale). Kalimat pengantar "Karena ini hari spesial kamu..." hanya di Letter (duplikat di Story dihapus).
- **Foto Bilqis** dikembalikan ke halaman Greeting (kolom kanan, di atas ucapan); dihapus dari Finale. Tafsiran: "slide 1" = Greeting yang berlabel "01"; bila yang dimaksud Cover, ubah.
- **Lagu langsung diputar**: dicoba saat situs dibuka; browser umumnya memblokirnya, jadi lagu mulai pada klik/tombol pertama di halaman mana pun (sekali saja; jeda manual tidak dibatalkan). Tombol Cover tetap memulai lagu. Ini menyimpang dari "tanpa autoplay" di master prompt; keputusan pengguna.
- **Insiden deploy**: satu deployment salah daftar file (Greeting kosong, content tak terkirim) dan satu lagi gagal build karena salinan inline salah ketik; keduanya tidak menggantikan versi aktif atau segera diganti. Versi aktif sekarang diverifikasi: SHA-1 seluruh 38 file di Vercel identik dengan file lokal.
- **Belum diverifikasi**: autoplay di HP sungguhan (iOS Safari/Android), pemutaran file lagu dari host Blob, foto termuat dari Blob di situs yang tayang.
