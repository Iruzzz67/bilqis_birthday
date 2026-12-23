# Bilqis Birthday Editorial

Situs ucapan ulang tahun enam halaman (teks saja) untuk Bilqis Aini Ibrahim, 23 Desember 2026.
React + Vite + TypeScript + Tailwind v4 + Motion. Palet: Deep Violet dan Butter Yellow.

Spesifikasi lengkap ada di `MASTER_PROMPT_BILQIS.md`; catatan tiap fase di `docs/PROJECT_PLAN.md`.

## Menjalankan

```bash
npm install
npm run dev        # pengembangan, http://localhost:5173
npm run build      # cek tipe + build produksi ke dist/
npm run preview    # coba hasil build, http://localhost:4173
```

Butuh Node 22 atau lebih baru.

## Mengubah teks

**Semua teks personal ada di satu file: `src/content/birthday-content.ts`.** Komponen tidak berisi teks personal.

Dua kalimat dikunci dan hanya boleh diubah dengan sengaja: `mainMessage` (pertanyaan utama) dan `closingMessage` (kalimat penutup).

Heading dan pesan utama dipecah per baris (`headingLines`, `messageLines`) hanya untuk tata letak. Kalau mengubah kalimatnya, ubah juga pecahannya. Saat `npm run dev`, konsol akan memberi peringatan kalau gabungan baris tidak sama dengan kalimat aslinya.

## Mengganti lagu

Alamat lagu ada di `audioSrc` di `src/content/birthday-content.ts`. Saat ini menunjuk ke file di **Vercel Blob** (store `bilqis-audio`), karena file MP3 terlalu besar untuk ikut di-deploy lewat konektor.

Untuk memakai file lokal: letakkan di `public/audio/birthday-track.mp3` dan ubah `audioSrc` menjadi `'/audio/birthday-track.mp3'`. Judul dan artis tampil di player dari `musicTitle` dan `musicArtist`.

- Tidak ada autoplay. Musik baru berbunyi setelah tombol play ditekan.
- Kalau file tidak ada atau tidak bisa dibaca, player menampilkan "Music unavailable" dan situs tetap berfungsi.
- Gunakan MP3 sungguhan dan ukuran kecil (sekitar 3 MB sudah cukup) supaya cepat dimuat di HP.

Memotong lagu supaya mulai dari menit tertentu, dengan fade-in singkat dan MP3 baru:

```bash
ffmpeg -ss 84 -i lagu-asli.mp3 -vn -map_metadata -1 \
  -af "afade=t=in:st=0:d=0.4" -c:a libmp3lame -b:a 128k -ar 44100 \
  public/audio/birthday-track.mp3
```

(`-ss 84` = mulai dari menit 1:24.) Pastikan kamu berhak memakai lagunya. Lagu berhak cipta di situs yang bisa dibuka lewat link publik bisa bermasalah, termasuk URL Blob-nya.

## Warna dan tipografi

Semua token ada di `src/styles/tokens.css`. Hanya enam warna brand yang tersedia; palet bawaan Tailwind sengaja dihapus. Font Cormorant Garamond dan DM Sans dimuat dari paket npm (self-hosted), bukan dari CDN.

## Deploy (Vercel)

Konfigurasi ada di `vercel.json`:

- Semua route (mis. `/letter`) diarahkan ke `index.html` supaya refresh tidak 404. Folder `/audio/` dan `/assets/` dikecualikan, jadi file yang tidak ada memberi 404 sungguhan.
- Alamat situs: `https://bilqis-birthday17.vercel.app` (proyek `bilqis-letter-1223` di Vercel).
- Header `X-Robots-Tag: noindex, nofollow` dan `<meta name="robots">` mencegah situs diindeks Google. Ini hanya menyembunyikan dari mesin pencari; siapa pun yang punya link tetap bisa membukanya, jadi bagikan link hanya ke Bilqis.

Dengan Vercel CLI: `npx vercel --prod`.

Versi dependensi di `package.json` dipin persis (tanpa `^`) supaya build di Vercel sama dengan build lokal.

## Struktur

```
src/content/birthday-content.ts   semua teks personal
src/config/pages.ts               urutan halaman, route, judul, warna latar
src/pages/                        enam halaman
src/components/{layout,typography,animation,music,ui}/
src/styles/tokens.css             design tokens
public/audio/                     (kosong; lagu dihosting di Vercel Blob, lihat bagian Mengganti lagu)
```
