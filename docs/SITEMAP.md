# SITEMAP — Bilqis Birthday Editorial

Status: rencana, menunggu persetujuan. Belum diimplementasikan.

---

## 1. Peta Halaman

Urutan baca linear, enam halaman, seperti edisi majalah mini.

| No. | Route | Halaman | Label halaman | Peran |
|---|---|---|---|---|
| 01 | `/` | Cover | (tanpa nomor) | Pembuka. Tidak membuka isi pesan utama. |
| 02 | `/greeting` | Birthday Greeting | 01 / A SPECIAL DAY | Ucapan selamat. |
| 03 | `/story` | The Story | 02 / SOMETHING I WANT TO SAY | Pusat emosional: pertanyaan utama. |
| 04 | `/letter` | A Little Letter | 03 / A LETTER FOR YOU | Surat pendek. |
| 05 | `/wishes` | My Wishes For You | 04 / WISHES FOR YOU | Harapan, tenang. |
| 06 | `/finale` | Finale | 05 / UNTIL THE NEXT CHAPTER | Penutup dan "Read It Again". |

Catatan penomoran: Cover tidak bernomor, sehingga Greeting menjadi "01" dan Finale "05", persis seperti eyebrow di master prompt. Indikator navigasi tetap menghitung enam halaman (mis. "3 / 6" dalam bentuk indikator titik/garis), jadi dua sistem penomoran ini dibedakan: **eyebrow = nomor bab editorial**, **indikator = posisi halaman**.

## 2. Alur Navigasi

```
Cover ──► Greeting ──► Story ──► Letter ──► Wishes ──► Finale
  ▲                                                       │
  └──────────────── "Read It Again" ──────────────────────┘
```

- Cover → Greeting lewat tombol utama "Open Your Birthday Letter" (CTA kuning). Teks alternatif "Mulai Baca" disiapkan di file konten dan **keputusan teks mana yang dipakai ada di bagian pertanyaan untuk pengguna**.
- Greeting hingga Wishes: tombol Previous dan Next.
- Finale: tidak ada Next. Tombol "Read It Again" kembali ke `/`.
- Cover: tidak ada Previous.

## 3. Elemen Navigasi

| Elemen | Perilaku |
|---|---|
| Previous / Next | Tombol teks kecil dengan panah (Lucide). Disembunyikan di ujung rute. |
| Indikator halaman | Enam segmen garis tipis. Segmen aktif Deep Violet dengan garis bawah Butter Yellow. |
| Nomor halaman | Label kecil huruf kapital, mis. `03 / 06`. |
| Keyboard | Panah kiri/kanan pindah halaman (tidak aktif saat fokus di slider volume). `Tab` urutan logis. Fokus terlihat jelas. |
| Mobile | Bilah navigasi tipis di bawah (maks. satu baris: Previous, indikator, Next). Tidak ada menu hamburger karena hanya enam halaman linear. |
| Music player | Tetap di luar area transisi halaman supaya tidak berhenti atau ter-reset saat pindah rute. |
| Skip link | "Lewati ke konten" untuk pembaca keyboard dan screen reader. |

## 4. Routing dan Refresh

- React Router dengan BrowserRouter, enam rute di atas, ditambah rute `*` untuk halaman tidak ditemukan (kembali ke Cover).
- Refresh di rute dalam tidak boleh 404. Konfigurasi hosting menjadi bagian Phase 6:
  - Vercel: `vercel.json` dengan rewrite ke `/index.html`.
  - Netlify: `public/_redirects`.
  - Hosting statis lain: fallback ke `index.html`.
- Perlu diverifikasi setelah deploy sungguhan. Tidak akan diklaim berhasil sebelum diuji.

## 5. Judul Dokumen per Halaman (untuk aksesibilitas dan SEO dasar)

| Route | `<title>` |
|---|---|
| `/` | Bilqis Birthday Editorial |
| `/greeting` | Happy Birthday, Bilqis — Bilqis Birthday Editorial |
| `/story` | There's Something on My Mind — Bilqis Birthday Editorial |
| `/letter` | A Note, Just for You — Bilqis Birthday Editorial |
| `/wishes` | Only Good Things for You — Bilqis Birthday Editorial |
| `/finale` | Once Again, Happy Birthday — Bilqis Birthday Editorial |

Fokus dipindahkan ke heading halaman setelah transisi agar pembaca screen reader tahu halaman berganti.

Karena ini pesan pribadi, `index.html` akan memakai `<meta name="robots" content="noindex, nofollow">` supaya tidak muncul di mesin pencari. Ini asumsi yang perlu dikonfirmasi (lihat PROJECT_PLAN).
