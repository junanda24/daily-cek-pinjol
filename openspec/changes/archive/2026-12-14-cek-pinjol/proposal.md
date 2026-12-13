# Proposal — CEK PINJOL!

## Apa
Web app mobile-first Bahasa Indonesia untuk memeriksa tawaran pinjaman online sebelum orang terlanjur klik "cairkan": (1) pencarian 94 penyelenggara LPBBTI/pindar berizin OJK (direktori per 14 Agustus 2026, diterbitkan 13 November 2026) dengan nama layanan + nama PT, (2) detektor red-flag tawaran (checklist tanda pinjol ilegal), (3) simulator jebakan: hitung bunga+biaya dan denda maksimum sah menurut SEOJK 19/SEOJK.06/2025 (konsumtif 0,3%/hari tenor ≤6 bulan, 0,2%/hari >6 bulan; total bunga+denda ≤100% pokok) dan bandingkan dengan tawaran pengguna, (4) panduan lapor (OJK 157, WA 081 157 157 157, FIND OJK) + riwayat cek tersimpan di localStorage.

## Kenapa mengejutkan
Orang biasanya cuma dapat daftar nama dari artikel. Di sini satu alur utuh: ketik nama aplikasi → tahu berizin atau tidak → uji tawarannya (red flag + angka bunga) → vonis jelas → langkah lapor. Simulator menunjukkan momen "pinjaman Rp1 juta tidak boleh jadi lebih dari Rp2 juta" yang jarang diketahui orang.

## Kenapa web app, tanpa backend
Data daftar bersifat statis (snapshot direktori), semua hitungan client-side, riwayat cukup localStorage. Backend tidak menambah nilai dan menambah risiko data pribadi; app ini justru tidak boleh meminta data pribadi apa pun.

## Anti-slop & IP
Copy Bahasa Indonesia natural, tanpa janji berlebihan. Nama layanan/PT adalah fakta direktori publik OJK. Tidak ada logo pihak ketiga. Disclaimer: bukan situs resmi OJK, verifikasi akhir ke FIND OJK/Kontak OJK 157; daftar dapat berubah; produk pinjaman bank/paylater multifinance berizin terpisah dan tidak ada di daftar ini.
