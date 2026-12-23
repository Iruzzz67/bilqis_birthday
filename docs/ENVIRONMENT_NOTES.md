# ENVIRONMENT NOTES — Bilqis Birthday Editorial

Phase 0 — Environment Audit
Tanggal audit: 20 Desember 2026 (Asia/Jakarta)
Status: hanya pemeriksaan. Belum ada kode website yang ditulis.

---

## 1. Direktori Proyek

| Item | Hasil |
|---|---|
| Working directory | `/home/claude` |
| Folder proyek | `/home/claude/birthday-editorial/` (baru dibuat pada audit ini) |
| Isi sebelum audit | Tidak ada proyek sebelumnya. Working directory hanya berisi konfigurasi sistem (`.cache`, `.config`, `.npm`, `.ssh`, `.claude`, dll.) |
| Git repository | Bukan (belum di-init) |
| Pekerjaan yang tertimpa | Tidak ada. Tidak ada file proyek lama. |

Folder yang dibuat: `docs/`, `public/audio/` (kosong).

## 2. File Spesifikasi

| File | Lokasi | Keterangan |
|---|---|---|
| Master prompt | `/mnt/user-data/uploads/attachment.txt` | Read-only. Dibaca penuh. Nama aslinya `MASTER_PROMPT_BILQIS.md`. |
| File audio | Belum ada | `public/audio/` kosong |

## 3. Runtime

| Tool | Versi / Status |
|---|---|
| Node.js | v22.23.5 |
| npm | 10.9.9 |
| Git | 2.43.0 |
| OS | Linux x86_64 (VM cloud), bukan Android/Termux |
| Registry npm | Dapat dijangkau (`npm view` berhasil) |
| TypeScript global | Tersedia, tetapi proyek akan memakai versi lokal |

Node v22.23.5 memenuhi syarat Vite terbaru (`^20.19.0 || >=22.12.0`).

## 4. Versi Paket (hasil `npm view` pada 20 Des 2026)

Versi ini hasil pengecekan registry, bukan jaminan kompatibilitas. Akan dipin dan diverifikasi saat Phase 2.

| Paket | Versi terbaru |
|---|---|
| react / react-dom | 19.3.1 |
| vite | 8.4.4 |
| @vitejs/plugin-react | 6.3.1 |
| typescript | 7.1.2 |
| tailwindcss | 4.3.5 |
| @tailwindcss/vite | 4.3.5 |
| motion | 15.0.3 (peer: React 18 atau 19) |
| react-router | 8.5.5 |
| lucide-react | 1.94.0 |
| @fontsource/cormorant-garamond | 5.3.1 |
| @fontsource/dm-sans | 5.3.1 |

Catatan: ini lompatan major dari versi yang umum dipakai sebelumnya (mis. TypeScript 7, React Router 8). Perubahan API belum diperiksa. Wajib dicek di dokumentasi resmi sebelum Phase 2 (lihat bagian 6).

## 5. Ketersediaan MCP dan Tools

| Tool di master prompt | Status | Keterangan |
|---|---|---|
| Hermes | **Tidak ditemukan** | `which hermes` tidak menemukan apa pun. Tidak dipakai. |
| Context7 MCP (langsung) | **Tidak tersedia** | Tidak ada server Context7 mandiri di sesi ini. |
| Context7 via Vercel MCP | Tersedia sebagian | Tool `search_vercel_documentation` memakai indeks Context7, tetapi hanya mencakup dokumentasi Vercel. Tidak mencakup React, Vite, Tailwind, Motion, atau React Router. |
| Filesystem MCP | Tidak ada | Diganti tool file bawaan sesi (Read, Write, Edit, Glob), yang bekerja di dalam folder proyek. |
| Playwright MCP | Tidak ada sebagai MCP | Namun paket `playwright` terpasang global dan Google Chrome for Testing 158 tersedia di `/usr/bin/google-chrome`. Pengujian browser kemungkinan bisa dilakukan lewat skrip Playwright. **Belum diuji jalan**, jadi belum bisa disebut berfungsi. |
| Skills | Tersedia | Lihat bagian 7. |

## 6. Konsekuensi dan Cara Mengatasi

1. **Verifikasi API tanpa Context7 untuk library non-Vercel.** Alternatif: membaca dokumentasi resmi lewat pencarian web dan WebFetch, dan membaca `package.json` serta tipe TypeScript dari paket yang terpasang. Hasil verifikasi akan dicatat per library di Phase 2.
2. **Pengujian browser.** Rencana: skrip Playwright dengan Chrome yang ada. Kalau gagal jalan, akan dilaporkan apa adanya.
3. **Deployment.** Tool Vercel MCP tersedia, tetapi tidak ada akun, project, atau izin yang dikonfirmasi. Tidak ada deployment yang dilakukan atau diklaim.

## 7. Skills yang Tersedia (relevan dengan prioritas master prompt)

| Prioritas master prompt | Skill yang ada |
|---|---|
| Frontend Design | `frontend-design` (terpasang) |
| UI/UX Design | `design:design-system`, `design:ux-copy`, `design:design-critique` |
| Accessibility | `design:accessibility-review` |
| Web Design Guidelines | Tidak ada skill dengan nama itu. Dicakup oleh `frontend-design` dan `design:design-system`. |
| SEO and Web Performance | Tidak ada skill khusus SEO. Ada `vercel:react-best-practices` untuk performa React. |

Tidak ada skill yang dipasang atau dikarang slug-nya.

## 8. Risiko Lingkungan

- Sesi ini berjalan di VM cloud, bukan di Android/Termux. Hasil build dan tes di sini belum membuktikan perilaku di perangkat target.
- File audio belum ada dan harus disediakan pengguna.
- Waktu: hari ini 20 Des 2026, ulang tahun 23 Des 2026.

## 9. Kesimpulan Phase 0

Lingkungan cukup untuk membangun proyek (Node, npm, registry, Chrome, Playwright). Dua kekurangan dari master prompt: tidak ada Hermes dan tidak ada Context7 langsung. Keduanya punya pengganti yang sudah dicatat di atas.
