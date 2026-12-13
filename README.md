# CEK PINJOL! — Cek Dulu, Baru Pinjam

Web app mobile-first berbahasa Indonesia untuk memeriksa tawaran pinjaman online sebelum terlanjur klik "cairkan". Tiga pertanyaan yang biasanya dijawab terpisah-pisah di artikel berbeda dijawab dalam satu alur: **aplikasi ini berizin OJK atau tidak, tawarannya berbau ilegal atau tidak, dan angka bunganya masih dalam batas sah atau sudah kelewatan.**

## Kenapa ide ini
Daftar pinjol legal biasanya cuma berupa tabel nama di artikel. Orang yang sedang didesak kebutuhan tidak butuh tabel — dia butuh vonis. CEK PINJOL! memberi vonis stempel ("ADA DI DAFTAR BERIZIN" / "TIDAK ADA DI DAFTAR 94 BERIZIN"), detektor red-flag, dan simulator yang menunjukkan fakta yang jarang diketahui: menurut SEOJK 19/SEOJK.06/2025, total bunga + denda pinjol konsumtif legal **tidak boleh melebihi 100% pokok** — pinjam Rp1.000.000, tagihan maksimum sahnya Rp2.000.000, telat berapa lama pun.

## Fitur
- **Cek Nama** — pencarian nama layanan + nama PT (abaikan kapital/spasi/tanda baca) atas 94 penyelenggara LPBBTI berizin OJK, snapshot direktori per 14 Agustus 2026 (diterbitkan 13 November 2026). Daftar lengkap 94 bisa dibuka dan digulir. DANA SYARIAH diberi badge peringatan: PT Dana Syariah Indonesia dikenai pembatasan kegiatan usaha OJK sejak 15 Oktober 2025.
- **Red Flag** — checklist 10 tanda bahaya tawaran pinjol ilegal (tawaran via WA pribadi, minta akses kontak/galeri, minta OTP, biaya di muka, ancaman sebar data, dll) dengan meter risiko dan vonis bertingkat.
- **Simulator Jebakan** — pokok, tenor, tarif ditawarkan, hari telat → batas sah harian (0,3%/hari tenor ≤6 bulan; 0,2%/hari >6 bulan), bunga+biaya maksimum, denda maksimum, plafon gabungan 100% pokok dengan bar visual, total tagihan maksimum sah, dan peringatan "Melebihi batas OJK" beserta nominal kelebihannya.
- **Lapor & Riwayat** — Kontak OJK 157, WhatsApp 081 157 157 157, FIND OJK (find.ojk.go.id), langkah bila sudah terjerat, dan riwayat pengecekan tersimpan di perangkat (localStorage, bisa dihapus).
- Tanpa login, tanpa backend, tanpa pengumpulan data pribadi. Jalan offline setelah termuat.

## Cara pakai
Buka aplikasinya, ketik nama aplikasi pinjaman yang menawarimu (atau nama PT-nya). Cocokkan pasangan nama layanan + PT dengan yang tertera di aplikasi penawar — aplikasi tiruan sering memakai nama dan logo lembaga berizin. Kalau tidak ketemu, jangan langsung menyimpulkan ilegal: pinjaman digital bank dan paylater perusahaan pembiayaan berizin terpisah dan tidak ada di daftar ini; verifikasi ke FIND OJK atau Kontak OJK 157.

## Menjalankan dari source
Source hasil build ada di `src/index.html` (satu file mandiri, hasil export artifact). Buka langsung di browser, atau sajikan foldernya:

```bash
cd src && python3 -m http.server 8000
# buka http://localhost:8000
```

Verifikasi mandiri (jsdom, butuh path jsdom disesuaikan):

```bash
node tests/verify.js   # 26/26 hijau saat rilis
```

## Tech stack
React + Vite + Tailwind (dibangun sebagai web artifact static, di-export jadi satu file HTML), client-side only, localStorage untuk riwayat. Tanpa backend.

## Struktur
```
src/index.html                              # aplikasi (export artifact, mandiri)
tests/verify.js                             # verifikasi mandiri jsdom
openspec/changes/archive/2026-12-14-cek-pinjol/  # proposal, spec, design, tasks
```

## Link hasil
- Artifact: slug `cek-pinjol` (Muse) — rilis 2026-12-14
- Repo: https://github.com/junanda24/daily-cek-pinjol

## Catatan build
- Data 94 pasangan nama layanan + PT mengikuti direktori LPBBTI OJK per 14 Agustus 2026; daftar bisa berubah sewaktu-waktu (OJK dapat memberi/mencabut izin). Ini **bukan situs resmi OJK** — verifikasi akhir selalu ke FIND OJK / Kontak OJK 157.
- Batas bunga/denda mengikuti SEOJK 19/SEOJK.06/2025 untuk pendanaan konsumtif. Pinjaman produktif punya batas berbeda dan sengaja tidak dihitung di simulator.
- Sengaja tidak dibuat: vonis mutlak "ilegal" untuk nama yang tidak ditemukan (bisa jadi produk bank/paylater berizin terpisah), dan rekomendasi aplikasi pinjaman tertentu (app ini alat cek, bukan etalase pinjol).
- Bagian dari program "1 Hari 1 Project".
