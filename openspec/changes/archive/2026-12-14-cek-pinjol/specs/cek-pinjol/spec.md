# Spec — cek-pinjol

## Requirement: Pencarian daftar berizin
Sistem SHALL memuat 94 pasangan nama layanan + PT dari direktori LPBBTI OJK per 14 Agustus 2026 dan mencari secara fuzzy (abaikan kapital/spasi/tanda baca) di kedua kolom.
- WHEN pengguna mengetik "adakami" THEN hasil menampilkan AdaKami — PT Pembiayaan Digital Indonesia dengan status "Ada di daftar berizin".
- WHEN nama tidak ditemukan THEN sistem menampilkan peringatan "Tidak ada di daftar 94 berizin" beserta catatan pinjaman bank/paylater berizin terpisah dan langkah verifikasi ke FIND OJK 157 — bukan vonis mutlak "ilegal".
- WHEN pengguna mengetik nama mirip (mis. "kredit pintar" vs tiruan) THEN sistem mengingatkan mencocokkan nama PT dan alamat situs resmi karena aplikasi tiruan memakai nama/logo lembaga lain.

## Requirement: Detektor red-flag
Sistem SHALL menyediakan checklist minimal 8 tanda bahaya (tawaran via WA/SMS pribadi, minta akses kontak/galeri, cair tanpa verifikasi, bunga tidak transparan, tenor sangat pendek menekan, minta biaya di muka, tidak ada alamat/PT jelas, ancaman sebar data) dengan skor risiko dan vonis bertingkat.
- WHEN ≥3 tanda dipilih THEN vonis "Bahaya — jangan lanjut" dengan alasan per tanda.

## Requirement: Simulator batas sah
Sistem SHALL menghitung, dari pokok, tenor hari, bunga+biaya ditawarkan (%/hari atau total), dan hari telat: batas maksimum sah harian (0,3% tenor ≤180 hari; 0,2% >180 hari), total bunga+biaya maksimum, denda maksimum, plafon total bunga+denda 100% pokok, dan total tagihan maksimum sah; lalu membandingkan tawaran pengguna dan menandai kelebihan di atas batas.
- WHEN pokok Rp1.000.000, tenor 30 hari, telat 90 hari THEN total bunga+denda maksimum yang ditampilkan tidak melebihi Rp1.000.000 dan total tagihan maksimum Rp2.000.000.

## Requirement: Riwayat & panduan lapor
Sistem SHALL menyimpan riwayat cek (nama, hasil, waktu) di localStorage, bisa dihapus, dan menampilkan panduan lapor OJK 157 / WA 081 157 157 157 / find.ojk.go.id serta langkah bila sudah terlanjur (dokumentasikan bukti, jangan pinjam lagi untuk menutup, hubungi OJK/Satgas PASTI).

## Requirement: Kejujuran data
Sistem SHALL menampilkan sumber + tanggal snapshot dan disclaimer bukan situs resmi OJK di halaman utama.
