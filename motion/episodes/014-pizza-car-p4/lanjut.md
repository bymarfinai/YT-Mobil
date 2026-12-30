# 014 The Pizza Car P4: catatan lanjut (akhir tahap 1, 30 Des 2026)

18 adegan sudah jadi bentuk kasar. Belum: detail, suara, gerbang GAGAL/LEMAH, pratinjau. Di container baru: PANDUAN §1, `motion/tools/siapkan.sh 014-pizza-car-p4`, `python3 motion/tools/ep-urai.py 014-pizza-car-p4`.

## Hasil cek tahap 1
- `ukur-ruang`: 9 dari 9 MUAT, badan 100%. `cek-alur`: cocok.
- `cek-tembus` cara ketat: NEMBUS 0. Sisa: KAKU (Lou menggerinda, Dex menahan napas di tombol: sengaja; penonton di belakang), SELIP di pergantian potongan (27,6; 38,3; 69,0), telapak montir 17 cm di atas lantai waktu berlutut (28,3).
- Jalur jalan terhadap dinding, gerai, dan panggung: bersih.

## Untuk tahap 2
- 10 `amblas`: CCTV lebih dekat, oven dan buntut mobil harus terbaca; pantulannya belum dilihat bergerak.
- 7 `lompat` (38,3–40,9): lebih dekat, bekas las membara harus kelihatan.
- 18 `naik`: jalur drone, api lebih jelas, mobil di tengah.
- 5 `marv`: geser kamera, per tebal jangan terpotong.
- 6: roda ditarik lepas (28–29,4) belum dicek geraknya. 14: gelembung sabun nyaris tidak kelihatan.
- 16: gerak lambat dan lampu mobil yang meredup belum dilihat bergerak.
- Suara: efek dan musik yang disetujui belum dicampur. Musik montase mulai sesudah 25,7 dtk.
- Ukuran berkas besar (GLB 35 MB, orang 24 MB): kelancaran di HP belum dicoba.

## Yang diputuskan
- Rangka dilas di atas kuda-kuda di pojok las, lalu diturunkan ke bagasi selagi membara.
- Kuda-kuda, batang sambungan soket, pita meteran berangka, dan kepala baut = bentuk sederhana di `ep.src`.
- 12 `kunci` memakai kamera baru, bukan `aksiMenempel`: menempel di kunci membuat gambarnya membingungkan.
- `EP.langsungTerang` baru di `motion/kit/seri.js`: gambar pertama tidak memudar dari hitam. Bawaannya tetap memudar.
