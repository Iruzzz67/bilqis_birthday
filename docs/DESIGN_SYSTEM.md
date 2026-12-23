# DESIGN SYSTEM — Bilqis Birthday Editorial

Status: rencana, menunggu persetujuan.
Arah: **Editorial Romantic Minimalism.** Identitas: **Deep Violet + Butter Yellow.**

---

## 1. Prinsip

1. Terasa seperti edisi majalah mini, bukan template ulang tahun.
2. Tipografi membawa desain. Tanpa foto, ilustrasi, atau ikon dekoratif.
3. Violet = identitas. Kuning = aksen yang punya tujuan.
4. Ruang kosong adalah bagian komposisi.
5. Setiap halaman punya komposisi berbeda tetapi satu sistem yang sama.

## 2. Token Warna

Enam warna dari master prompt, tidak diubah.

| Token CSS | Nama | Hex | Peran |
|---|---|---|---|
| `--color-violet` | Deep Violet | `#39245F` | Identitas, heading, state aktif, latar bagian penuh |
| `--color-yellow` | Butter Yellow | `#F5D76E` | Aksen khas, CTA, highlight, indikator |
| `--color-ivory` | Warm Ivory | `#F8F5EF` | Latar utama, permukaan baca |
| `--color-lavender` | Lavender Mist | `#E9E0F2` | Latar sekunder, permukaan lembut |
| `--color-ink` | Midnight Ink | `#241D2D` | Teks isi |
| `--color-sand` | Soft Sand | `#C9B5A0` | Garis tipis, border, detail |

### Token turunan (hanya variasi fungsional, bukan warna baru)

| Token | Nilai | Pemakaian |
|---|---|---|
| `--color-violet-ink` | violet pada opasitas ~72% di atas ivory | Teks sekunder pada ivory (label, keterangan). Wajib dicek kontras. |
| `--color-ivory-on-violet` | ivory pada opasitas ~85% | Teks isi di atas latar violet |
| `--color-focus` | `--color-violet` di atas ivory, `--color-yellow` di atas violet | Cincin fokus |

### Aturan pasangan warna (penting untuk keterbacaan)

Perkiraan rasio kontras WCAG dihitung kasar dari luminansi. **Akan diverifikasi dengan alat saat QA (Phase 5)**, jadi angka ini belum final.

| Teks / elemen | Latar | Perkiraan rasio | Aturan |
|---|---|---|---|
| Ink | Ivory | sekitar 15:1 | Aman untuk teks isi |
| Violet | Ivory | sekitar 12:1 | Aman untuk heading dan teks |
| Violet | Lavender | sekitar 10:1 | Aman |
| Ivory | Violet | sekitar 12:1 | Aman untuk teks di latar violet |
| Yellow | Violet | sekitar 9:1 | Aman untuk label dan aksen di latar violet |
| Violet | Yellow | sekitar 9:1 | Aman untuk teks tombol kuning |
| **Yellow** | **Ivory** | **sekitar 1,3:1** | **DILARANG sebagai teks atau garis penting.** Hanya boleh sebagai blok latar di belakang teks violet atau ink. |
| **Sand** | **Ivory** | **sekitar 1,9:1** | **Hanya dekoratif (garis, border).** Tidak boleh membawa informasi atau teks. |

Konsekuensi desain: kuning di atas latar terang dipakai sebagai **highlight di belakang kata** (seperti stabilo), bukan sebagai warna huruf. Kuning sebagai warna huruf atau garis hanya di atas Deep Violet.

### Distribusi per halaman (panduan, bukan aturan kaku)

| Halaman | Latar dominan | Peran violet | Peran kuning |
|---|---|---|---|
| Cover | Violet penuh | Latar identitas | Tombol, tanggal, satu kata sorot |
| Greeting | Ivory | Heading | Sorotan kecil pada satu frasa |
| Story | Ivory, dengan pesan utama dalam blok violet atau violet-di-ivory | Pesan utama | Sorot pada frasa kunci |
| Letter | Ivory (kolom baca) di atas lavender | Heading | Garis aksen / sorot "Untuk Bilqis," |
| Wishes | Lavender dan ivory | Heading | Detail kecil (penanda tiap baris) |
| Finale | Violet penuh | Latar penutup | Tombol, penanda |

Dua halaman berlatar violet penuh (Cover dan Finale) membingkai pengalaman. Empat halaman lain terang, sesuai larangan "jangan semua halaman ungu". Total sejalan dengan distribusi awal (ivory sekitar 45%, violet sekitar 30%).

### Anti-pola warna
- Tidak ada gradient. Latar selalu warna solid.
- Tidak ada glow atau bayangan berat. Kedalaman lewat garis tipis dan kontras blok warna.
- Tidak ada warna di luar enam token.

## 3. Tipografi

Dua keluarga, sesuai master prompt.

| Peran | Font | Catatan |
|---|---|---|
| Display / heading / pesan utama / surat | **Cormorant Garamond** | Serif editorial. Bobot 500 sampai 600 untuk ukuran kecil, 400 sampai 500 untuk ukuran besar. Italic untuk penekanan dan surat. |
| Body / label / UI | **DM Sans** | Bobot 400 dan 500. Label kapital dengan letter-spacing. |

Playfair Display dan Inter tidak dipakai (cukup dua keluarga).

Pemuatan: paket `@fontsource` (self-hosted lewat npm), hanya subset Latin dan bobot yang dipakai, `font-display: swap`. Tidak bergantung pada CDN Google saat dibuka. Alasan: menghindari permintaan eksternal dan kegagalan font di jaringan lambat.

### Skala tipografi (fluid, mobile-first)

| Token | Pemakaian | Mobile | Desktop | Line-height |
|---|---|---|---|---|
| `display-xl` | Heading Cover, pesan utama Story | sekitar 44px | sekitar 112px | 0,95 – 1,0 |
| `display-lg` | Heading halaman | sekitar 38px | sekitar 80px | 1,0 |
| `display-md` | Subheading, "Untuk Bilqis," | sekitar 28px | sekitar 44px | 1,15 |
| `letter` | Isi surat (Cormorant, bobot 500) | 20px | 24px | 1,65 |
| `body` | Isi biasa (DM Sans) | 16px | 18px | 1,65 |
| `small` | Keterangan | 14px | 15px | 1,5 |
| `label` | Eyebrow, nomor, tombol kecil (kapital, DM Sans 500, tracking 0,16em) | 12px | 13px | 1,3 |

Ukuran diimplementasikan dengan `clamp()`. Angka di atas adalah titik awal untuk disetel saat melihat hasil nyata, tidak final.

Aturan:
- Lebar baca paragraf 55 sampai 68 karakter (`max-width: 62ch`); surat lebih sempit (sekitar 52ch).
- Teks isi tidak pernah di bawah 16px di mobile (kecuali label kapital 12px yang bukan teks baca panjang).
- Heading memakai Deep Violet di latar terang. Pesan Story boleh memakai line break yang disengaja.
- Tanpa animasi per huruf.

## 4. Grid dan Layout

| | Desktop | Tablet | Mobile |
|---|---|---|---|
| Kolom | 12 | 8 | 4 |
| Lebar maksimum | 1280px | fluid | fluid |
| Gutter | 24px | 20px | 16px |
| Margin sisi | 48px | 32px | 20px |

- Komposisi asimetris tetapi seimbang. Heading boleh mengambil kolom 1–9 sementara teks isi di kolom 7–11, dan seterusnya, berbeda tiap halaman.
- Tidak ada horizontal overflow pada lebar 320px. Akan diuji.
- Tinggi halaman memakai `min-height: 100dvh` agar aman di browser mobile dengan bilah alamat yang berubah.
- Halaman boleh bergulir vertikal bila isi lebih panjang dari layar (terutama surat di ponsel kecil). Tidak ada konten yang terpotong.

## 5. Sistem Spacing

Basis 4px. Skala:

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 160`

| Token | Nilai | Pemakaian |
|---|---|---|
| `space-1` | 4px | Jarak mikro |
| `space-2` | 8px | Jarak ikon dan teks |
| `space-3` | 12px | Padding tombol vertikal |
| `space-4` | 16px | Gutter mobile |
| `space-6` | 24px | Antar paragraf pendek |
| `space-8` | 32px | Antar kelompok |
| `space-12` | 48px | Margin sisi desktop |
| `space-16` | 64px | Antar blok besar |
| `space-24` | 96px | Ruang napas antar bagian |
| `space-32` | 128px | Ruang kosong editorial |
| `space-40` | 160px | Ruang kosong maksimum (desktop) |

## 6. Bentuk, Garis, dan Detail

- Radius: **0 sampai 2px** secara umum. Tombol dan elemen UI persegi atau nyaris persegi (editorial, bukan "bubbly"). Tidak ada kontainer bulat berlebihan.
- Garis: 1px, warna sand (di ivory) atau kuning/ivory pudar (di violet). Dipakai sebagai pemisah, bukan dekorasi acak.
- Bayangan: tidak dipakai. Kedalaman lewat blok warna dan garis.
- Detail khas editorial: nomor halaman kecil, label kapital, garis tipis penuh lebar, "folio" di pojok (nama proyek dan nomor).
- Tanpa ikon dekoratif. Lucide hanya untuk fungsi: panah navigasi, play/pause, volume.
- Tanpa hati, bunga, atau stiker. Sisi "sedikit playful" datang dari sorot kuning pada kata, ritme baris, dan satu detail kecil per halaman.

## 7. Komponen Inti (gaya)

| Komponen | Gaya |
|---|---|
| Tombol utama (CTA) | Latar Butter Yellow, teks Deep Violet 500, kapital kecil dengan tracking, padding generous, radius 0 sampai 2px. Hover: geser 2px ke atas dan latar sedikit lebih gelap (bukan glow). Fokus: cincin 2px Deep Violet dengan offset (di atas ivory) atau kuning (di atas violet). |
| Tombol sekunder | Teks violet, garis bawah 1px. Hover: garis bawah menebal jadi kuning di atas violet, atau menjadi violet penuh di atas ivory. |
| Sorot (highlight) | Blok latar kuning di belakang beberapa kata (seperti stabilo), teks tetap violet atau ink. Maksimal satu atau dua per halaman. |
| Eyebrow | Label kapital DM Sans, tracking lebar, di atas heading, diawali nomor. |
| Indikator halaman | Enam segmen garis 2px. Aktif: violet (di ivory) atau ivory (di violet) dengan garis kuning. |
| Music player | Lihat PROJECT_PLAN bagian 7. |
| Folio | Baris kecil di tepi atas atau bawah: nama proyek kiri, nomor kanan. |

## 8. Token Motion

| Token | Nilai |
|---|---|
| `--motion-fast` | 150ms |
| `--motion-base` | 300ms |
| `--motion-slow` | 500ms |
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Pergeseran vertikal | 12 sampai 16px |

Aturan: hanya opasitas dan transform (murah untuk dirender). Tanpa kedipan. Tanpa efek bercahaya. Reduced motion dijelaskan di PROJECT_PLAN bagian 6.

## 9. Aksesibilitas Visual

- Semua pasangan teks/latar diverifikasi ≥ 4,5:1 (teks biasa) dan ≥ 3:1 (teks besar dan elemen UI) saat QA.
- Cincin fokus selalu terlihat dan tidak bergantung pada warna kuning di atas ivory.
- Informasi tidak disampaikan hanya lewat warna. Status player punya teks ("Now Playing" / "Music Paused"), bukan sekadar titik kuning.
- Target sentuh minimal 44 × 44px untuk tombol navigasi dan player.

## 10. Implementasi Token (rencana)

Tailwind v4 memakai konfigurasi berbasis CSS. Token dipusatkan di satu file, `src/styles/tokens.css`, dengan variabel CSS dan blok `@theme` supaya kelas utilitas Tailwind (mis. `bg-violet`, `text-ink`) memakai token yang sama. Tidak ada nilai heks di komponen.

```css
:root {
  --color-violet: #39245F;
  --color-yellow: #F5D76E;
  --color-ivory: #F8F5EF;
  --color-lavender: #E9E0F2;
  --color-ink: #241D2D;
  --color-sand: #C9B5A0;
}
```

Sintaks `@theme` Tailwind v4 akan diverifikasi ke dokumentasi resmi sebelum dipakai di Phase 2.
