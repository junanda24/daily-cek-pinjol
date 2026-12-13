# Design — CEK PINJOL!

- Bentuk: web artifact static, client-side only, mobile-first, Bahasa Indonesia.
- Stack artifact: React + Vite + Tailwind (builder), tanpa backend, tanpa login, tanpa pengumpulan data pribadi.
- Struktur mengikuti ARCHITECTURE.md pola single-file section discipline untuk static app: data daftar terpisah dari logika hitung dan UI section (Cek Nama / Red Flag / Simulator / Lapor / Riwayat).
- State buckets: (1) data statis daftar 94 + aturan SEOJK; (2) UI state tab & form; (3) derived hasil cek/skor/simulasi; (4) persistent localStorage riwayat cek; (5) tidak ada server state.
- Visual: mode Operate (local-impeccable) — tegas seperti rambu peringatan: latar terang hangat, tinta gelap, aksen merah bahaya + hijau aman, tipografi besar terbaca, kartu hasil vonis yang jelas. Delight: animasi vonis (stempel "BERIZIN / TIDAK ADA DI DAFTAR"), meter risiko red-flag bergerak, bar plafon 100% di simulator.
- Aksesibilitas: kontras AA, target sentuh ≥44px, label form eksplisit, hasil tidak hanya dibedakan warna.
- IP: tanpa logo pihak ketiga; nama layanan/PT fakta publik; disclaimer bukan situs resmi OJK.
